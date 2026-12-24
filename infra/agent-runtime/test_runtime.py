import json, os, tempfile, threading, unittest, urllib.request, urllib.error
from http.server import ThreadingHTTPServer
import runtime
class RuntimeTests(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();runtime.DB_PATH=os.path.join(self.tmp.name,"db.sqlite3");runtime.TOKEN="test-token";runtime.init_db()
  self.server=ThreadingHTTPServer(("127.0.0.1",0),runtime.Handler);self.thread=threading.Thread(target=self.server.serve_forever,daemon=True);self.thread.start();self.base="http://127.0.0.1:%s"%self.server.server_port
 def tearDown(self):self.server.shutdown();self.server.server_close();self.tmp.cleanup()
 def request(self,path,method="GET",body=None,auth=True):
  data=json.dumps(body).encode() if body is not None else None
  req=urllib.request.Request(self.base+path,data=data,method=method,headers={"Content-Type":"application/json",**({"Authorization":"Bearer test-token"} if auth else {})})
  return urllib.request.urlopen(req)
 def test_health_and_auth(self):
  self.assertTrue(json.load(self.request("/health"))["ok"])
  with self.assertRaises(urllib.error.HTTPError) as e:self.request("/v1/tasks",auth=False)
  self.assertEqual(e.exception.code,401)
 def test_persistent_task_and_event_cursor(self):
  created=json.load(self.request("/v1/tasks","POST",{"title":"Test zadanie"}));self.assertEqual(created["status"],"WAITING_AGENT_BACKEND")
  self.assertEqual(json.load(self.request("/v1/tasks"))["items"][0]["task_id"],created["task_id"])
  events=json.load(self.request("/v1/events"))["items"];self.assertGreaterEqual(len(events),2)
  self.assertEqual(json.load(self.request("/v1/events?after=1"))["items"][0]["seq"],2)
 def test_unified_workspace_records_and_event_cursor(self):
  record={"schema_version":"syntax.domain/0.1","id":"node-live-01","type":"NODE","workspace_id":"private-main","visibility":"PRIVATE","revision":1,"title":"Keter","description":"Węzeł testowy","epistemic_status":"TRADITIONAL","source_ids":[],"tags":[]}
  req=urllib.request.Request(self.base+"/v1/workspaces/private-main/records",data=json.dumps({"record":record,"event_id":"evt-live-01","actor_id":"OWNER","device_id":"android-test","base_revision":0}).encode(),method="POST",headers={"Content-Type":"application/json","Authorization":"Bearer test-token"})
  accepted=json.load(urllib.request.urlopen(req));self.assertTrue(accepted["accepted"]);self.assertEqual(accepted["revision"],1)
  items=json.load(self.request("/v1/workspaces/private-main/records"))["items"];self.assertEqual(items[0]["id"],"node-live-01")
  events=json.load(self.request("/v1/workspaces/private-main/events?after=0"))["items"];self.assertEqual(events[0]["event_id"],"evt-live-01");self.assertEqual(events[0]["actor_id"],"OWNER")
  changed={**record,"revision":1,"title":"Nadpisana wersja"}
  req=urllib.request.Request(self.base+"/v1/workspaces/private-main/records",data=json.dumps({"record":changed}).encode(),method="POST",headers={"Content-Type":"application/json","Authorization":"Bearer test-token"})
  with self.assertRaises(urllib.error.HTTPError) as e:urllib.request.urlopen(req)
  self.assertEqual(e.exception.code,409)
 def test_unified_domain_contract_validation(self):
  record={"schema_version":"syntax.domain/0.1","id":"node-valid-01","type":"NODE","workspace_id":"ws-a","title":"Sin"}
  self.assertTrue(runtime.validate_record(record)["valid"])
  record["type"]="UNKNOWN"
  self.assertFalse(runtime.validate_record(record)["valid"])
 def test_idempotent_task_creation_and_input_limits(self):
  data={"title":"Jedno zadanie"}
  first=json.load(self.request("/v1/tasks","POST",data))
  req=urllib.request.Request(self.base+"/v1/tasks",data=json.dumps(data).encode(),method="POST",headers={"Content-Type":"application/json","Authorization":"Bearer test-token","Idempotency-Key":"mobile-session-001"})
  second=json.load(urllib.request.urlopen(req))
  req2=urllib.request.Request(self.base+"/v1/tasks",data=json.dumps(data).encode(),method="POST",headers={"Content-Type":"application/json","Authorization":"Bearer test-token","Idempotency-Key":"mobile-session-001"})
  replay=json.load(urllib.request.urlopen(req2))
  self.assertEqual(second["task_id"],replay["task_id"]);self.assertTrue(replay["idempotent_replay"])
  self.assertEqual(len(json.load(self.request("/v1/tasks"))["items"]),2)
  with self.assertRaises(urllib.error.HTTPError) as e:self.request("/v1/tasks","POST",{"title":"x"*161})
  self.assertEqual(e.exception.code,422)
if __name__=="__main__":unittest.main()
