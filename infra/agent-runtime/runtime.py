#!/usr/bin/env python3
"""SYNTAX Agent Runtime bootstrap: durable task/event API, not an AI model runner."""
import json, os, sqlite3, threading, uuid
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs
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
  CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status,created_at);CREATE INDEX IF NOT EXISTS idx_events_task ON events(task_id,seq);CREATE TABLE IF NOT EXISTS idempotency_keys(idempotency_key TEXT PRIMARY KEY,task_id TEXT NOT NULL UNIQUE,created_at TEXT NOT NULL,FOREIGN KEY(task_id) REFERENCES tasks(task_id));""")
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
