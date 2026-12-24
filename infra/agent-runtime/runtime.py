#!/usr/bin/env python3
"""SYNTAX Agent Runtime bootstrap: durable task/event API, not an AI model runner."""
import json, os, sqlite3, threading, uuid
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs
from domain_contract import validate_record, VERSION as DOMAIN_VERSION
DB_PATH=os.environ.get("SYNTAX_DB_PATH","/data/syntax-runtime.sqlite3")
TOKEN=os.environ.get("SYNTAX_RUNTIME_TOKEN","")
HOST=os.environ.get("SYNTAX_HOST","0.0.0.0")
PORT=int(os.environ.get("PORT","8080"))
SCHEMA="syntax.runtime/0.1"
def now(): return datetime.now(timezone.utc).isoformat()
def connect():
 os.makedirs(os.path.dirname(DB_PATH) or ".",exist_ok=True)
 c=sqlite3.connect(DB_PATH,timeout=30);c.row_factory=sqlite3.Row
 c.execute("PRAGMA journal_mode=WAL");c.execute("PRAGMA foreign_keys=ON");return c
def init_db():
 with connect() as c:
  c.executescript("""CREATE TABLE IF NOT EXISTS tasks(task_id TEXT PRIMARY KEY,process_id TEXT NOT NULL,parent_task_id TEXT,title TEXT NOT NULL,description TEXT NOT NULL,status TEXT NOT NULL,priority TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL,progress INTEGER NOT NULL DEFAULT 0,result_json TEXT);
  CREATE TABLE IF NOT EXISTS events(seq INTEGER PRIMARY KEY AUTOINCREMENT,event_id TEXT UNIQUE NOT NULL,task_id TEXT NOT NULL,event_type TEXT NOT NULL,actor_id TEXT NOT NULL,created_at TEXT NOT NULL,payload_json TEXT NOT NULL,FOREIGN KEY(task_id) REFERENCES tasks(task_id));
  CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status,created_at);CREATE INDEX IF NOT EXISTS idx_events_task ON events(task_id,seq);CREATE TABLE IF NOT EXISTS idempotency_keys(idempotency_key TEXT PRIMARY KEY,task_id TEXT NOT NULL UNIQUE,created_at TEXT NOT NULL,FOREIGN KEY(task_id) REFERENCES tasks(task_id));CREATE TABLE IF NOT EXISTS domain_records(workspace_id TEXT NOT NULL,record_id TEXT NOT NULL,record_type TEXT NOT NULL,revision INTEGER NOT NULL,visibility TEXT NOT NULL,record_json TEXT NOT NULL,updated_at TEXT NOT NULL,PRIMARY KEY(workspace_id,record_id));CREATE TABLE IF NOT EXISTS domain_events(seq INTEGER PRIMARY KEY AUTOINCREMENT,event_id TEXT UNIQUE NOT NULL,workspace_id TEXT NOT NULL,entity_type TEXT NOT NULL,entity_id TEXT NOT NULL,operation TEXT NOT NULL,actor_id TEXT NOT NULL,device_id TEXT,base_revision INTEGER NOT NULL,created_at TEXT NOT NULL,payload_json TEXT NOT NULL);CREATE INDEX IF NOT EXISTS idx_domain_events_workspace_seq ON domain_events(workspace_id,seq);CREATE TABLE IF NOT EXISTS domain_conflicts(conflict_id TEXT PRIMARY KEY,workspace_id TEXT NOT NULL,record_id TEXT NOT NULL,event_id TEXT NOT NULL UNIQUE,base_revision INTEGER NOT NULL,current_revision INTEGER NOT NULL,current_json TEXT NOT NULL,candidate_json TEXT NOT NULL,created_at TEXT NOT NULL);CREATE INDEX IF NOT EXISTS idx_domain_conflicts_workspace_record ON domain_conflicts(workspace_id,record_id,created_at);""")
def event(c,task_id,kind,actor,payload):
 c.execute("INSERT INTO events(event_id,task_id,event_type,actor_id,created_at,payload_json) VALUES(?,?,?,?,?,?)",(str(uuid.uuid4()),task_id,kind,actor,now(),json.dumps(payload or {},ensure_ascii=False)))
def task_dict(row):
 d=dict(row)
 if d.get("result_json") is not None:d["result"]=json.loads(d.pop("result_json"))
 else:d.pop("result_json",None)
 return d
class Handler(BaseHTTPRequestHandler):
 server_version="SYNTAXRuntime/0.1"
 def log_message(self,fmt,*args):print(json.dumps({"time":now(),"remote":self.client_address[0],"message":fmt%args}),flush=True)
 def send(self,code,obj):
  body=json.dumps(obj,ensure_ascii=False).encode();self.send_response(code);self.send_header("Content-Type","application/json; charset=utf-8");self.send_header("Content-Length",str(len(body)));self.send_header("Cache-Control","no-store");self.end_headers();self.wfile.write(body)
 def body(self):
  n=int(self.headers.get("Content-Length","0"))
  if n>65536:raise ValueError("Body too large")
  return json.loads(self.rfile.read(n) or b"{}")
 def authorized(self):return bool(TOKEN) and self.headers.get("Authorization","")==("Bearer "+TOKEN)
 def do_GET(self):
  p=urlparse(self.path)
  if p.path=="/health":self.send(200,{"ok":True,"schema":SCHEMA,"service":"syntax-agent-runtime","time":now()});return
  if not self.authorized():self.send(401,{"error":"UNAUTHORIZED"});return
  if p.path=="/v1/tasks":
   status=parse_qs(p.query).get("status",[None])[0]
   with connect() as c:rows=c.execute("SELECT * FROM tasks"+(" WHERE status=?" if status else "")+" ORDER BY created_at DESC LIMIT 200",([status] if status else [])).fetchall()
   self.send(200,{"items":[task_dict(x) for x in rows]});return
  if p.path=="/v1/events":
   after=max(0,int(parse_qs(p.query).get("after",[0])[0]))
   with connect() as c:rows=c.execute("SELECT * FROM events WHERE seq>? ORDER BY seq LIMIT 500",(after,)).fetchall()
   self.send(200,{"items":[{**dict(x),"payload":json.loads(x["payload_json"])} for x in rows]});return
  parts=p.path.strip("/").split("/")
  if len(parts)==4 and parts[:2]==["v1","workspaces"] and parts[3]=="records":
   workspace=parts[2]
   with connect() as c:rows=c.execute("SELECT record_json FROM domain_records WHERE workspace_id=? ORDER BY updated_at DESC LIMIT 1000",(workspace,)).fetchall()
   self.send(200,{"schema_version":DOMAIN_VERSION,"items":[json.loads(x["record_json"]) for x in rows]});return
  if len(parts)==4 and parts[:2]==["v1","workspaces"] and parts[3]=="events":
   workspace=parts[2];after=max(0,int(parse_qs(p.query).get("after",[0])[0]))
   with connect() as c:rows=c.execute("SELECT * FROM domain_events WHERE workspace_id=? AND seq>? ORDER BY seq LIMIT 500",(workspace,after)).fetchall()
   self.send(200,{"items":[{**dict(x),"payload":json.loads(x["payload_json"])} for x in rows]});return
  self.send(404,{"error":"NOT_FOUND"})
 def do_POST(self):
  if not self.authorized():self.send(401,{"error":"UNAUTHORIZED"});return
  try:data=self.body()
  except Exception as e:self.send(400,{"error":"INVALID_BODY","detail":str(e)});return
  p=urlparse(self.path).path
  if p=="/v1/tasks":
   title=str(data.get("title","")).strip()
   description=str(data.get("description",""))
   if not title:self.send(422,{"error":"TITLE_REQUIRED"});return
   if len(title)>160 or len(description)>8000:self.send(422,{"error":"FIELD_TOO_LONG"});return
   idem=self.headers.get("Idempotency-Key","").strip()
   if idem and (len(idem)>128 or any(ord(ch)<33 or ord(ch)>126 for ch in idem)):
    self.send(400,{"error":"INVALID_IDEMPOTENCY_KEY"});return
   task_id="task-"+uuid.uuid4().hex;process_id=str(data.get("process_id") or "process-"+uuid.uuid4().hex);stamp=now()
   priority=data.get("priority","NORMAL")
   if priority not in ("LOW","NORMAL","HIGH","CRITICAL"):priority="NORMAL"
   with connect() as c:
    if idem:
     existing=c.execute("SELECT t.* FROM idempotency_keys i JOIN tasks t ON t.task_id=i.task_id WHERE i.idempotency_key=?",(idem,)).fetchone()
     if existing:
      self.send(200,{"task_id":existing["task_id"],"process_id":existing["process_id"],"status":existing["status"],"created_at":existing["created_at"],"idempotent_replay":True});return
    c.execute("INSERT INTO tasks(task_id,process_id,parent_task_id,title,description,status,priority,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)",(task_id,process_id,data.get("parent_task_id"),title,description,"WAITING_AGENT_BACKEND",priority,stamp,stamp))
    if idem:c.execute("INSERT INTO idempotency_keys(idempotency_key,task_id,created_at) VALUES(?,?,?)",(idem,task_id,stamp))
    event(c,task_id,"TASK_CREATED","OWNER",{"runtime_schema":SCHEMA});event(c,task_id,"TASK_WAITING_AGENT_BACKEND","SYNTAX_RUNTIME",{"note":"Persisted; no model adapter configured."})
   self.send(201,{"task_id":task_id,"process_id":process_id,"status":"WAITING_AGENT_BACKEND","created_at":stamp});return
  parts=p.strip("/").split("/")
  if len(parts)==4 and parts[:2]==["v1","workspaces"] and parts[3]=="records":
   workspace=parts[2];record=data.get("record");check=validate_record(record)
   if not check["valid"]:self.send(422,{"error":"INVALID_RECORD","details":check["errors"]});return
   if record.get("workspace_id")!=workspace:self.send(422,{"error":"WORKSPACE_MISMATCH"});return
   record_id=record["id"];record_type=record["type"];visibility=record.get("visibility","PRIVATE");revision=int(record.get("revision",1));stamp=now()
   event_id=str(data.get("event_id") or uuid.uuid4());actor=str(data.get("actor_id") or "OWNER");device=data.get("device_id");base_revision=int(data.get("base_revision",0))
   duplicate_response=None
   conflict_response=None
   accepted_response=None
   with connect() as c:
    prior=c.execute("SELECT seq,operation,payload_json FROM domain_events WHERE event_id=?",(event_id,)).fetchone()
    if prior:
     duplicate_response={"accepted":True,"duplicate":True,"event_id":event_id,"workspace_sequence":prior["seq"],"operation":prior["operation"]}
    else:
     existing=c.execute("SELECT revision,record_json FROM domain_records WHERE workspace_id=? AND record_id=?",(workspace,record_id)).fetchone()
     current_revision=int(existing["revision"]) if existing else 0
     current_json=existing["record_json"] if existing else "{}"
     conflict=(base_revision!=current_revision or revision<=current_revision)
     if conflict:
      conflict_id=str(uuid.uuid4())
      candidate_json=json.dumps(record,ensure_ascii=False)
      conflict_payload=json.dumps({"reason":"BASE_REVISION_MISMATCH","current_revision":current_revision,"base_revision":base_revision,"candidate_revision":revision,"current":json.loads(current_json),"candidate":record},ensure_ascii=False)
      c.execute("INSERT INTO domain_conflicts(conflict_id,workspace_id,record_id,event_id,base_revision,current_revision,current_json,candidate_json,created_at) VALUES(?,?,?,?,?,?,?,?,?)",(conflict_id,workspace,record_id,event_id,base_revision,current_revision,current_json,candidate_json,stamp))
      c.execute("INSERT INTO domain_events(event_id,workspace_id,entity_type,entity_id,operation,actor_id,device_id,base_revision,created_at,payload_json) VALUES(?,?,?,?,?,?,?,?,?,?)",(event_id,workspace,record_type,record_id,"CONFLICT",actor,device,base_revision,stamp,conflict_payload))
      seq=c.execute("SELECT last_insert_rowid()").fetchone()[0]
      conflict_response={"error":"REVISION_CONFLICT","conflict_id":conflict_id,"workspace_sequence":seq,"base_revision":base_revision,"current_revision":current_revision,"candidate_revision":revision,"preserved":True}
     else:
      c.execute("INSERT INTO domain_records(workspace_id,record_id,record_type,revision,visibility,record_json,updated_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(workspace_id,record_id) DO UPDATE SET record_type=excluded.record_type,revision=excluded.revision,visibility=excluded.visibility,record_json=excluded.record_json,updated_at=excluded.updated_at",(workspace,record_id,record_type,revision,visibility,json.dumps(record,ensure_ascii=False),stamp))
      c.execute("INSERT INTO domain_events(event_id,workspace_id,entity_type,entity_id,operation,actor_id,device_id,base_revision,created_at,payload_json) VALUES(?,?,?,?,?,?,?,?,?,?)",(event_id,workspace,record_type,record_id,"UPSERT",actor,device,base_revision,stamp,json.dumps({"record":record},ensure_ascii=False)))
      seq=c.execute("SELECT last_insert_rowid()").fetchone()[0]
      accepted_response={"accepted":True,"event_id":event_id,"workspace_sequence":seq,"record_id":record_id,"revision":revision}
   if duplicate_response is not None:self.send(200,duplicate_response);return
   if conflict_response is not None:self.send(409,conflict_response);return
   self.send(201,accepted_response);return
  if p.startswith("/v1/tasks/") and p.endswith("/events"):
   task_id=p.split("/")[3]
   with connect() as c:
    if not c.execute("SELECT 1 FROM tasks WHERE task_id=?",(task_id,)).fetchone():self.send(404,{"error":"TASK_NOT_FOUND"});return
    event(c,task_id,str(data.get("type","AGENT_REPORT")),str(data.get("actor_id","SYNTAX_RUNTIME")),data.get("payload",{}))
   self.send(201,{"ok":True});return
  self.send(404,{"error":"NOT_FOUND"})
if __name__=="__main__":
 if not TOKEN:raise SystemExit("SYNTAX_RUNTIME_TOKEN must be configured; refusing insecure startup.")
 init_db();print(json.dumps({"event":"runtime_started","schema":SCHEMA,"port":PORT,"db":DB_PATH}),flush=True)
 ThreadingHTTPServer((HOST,PORT),Handler).serve_forever()
