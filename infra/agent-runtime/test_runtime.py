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
