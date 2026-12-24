(function(){
"use strict";
const A=window.SyntaxAgentOrchestration;
if(!A||!window.SyntaxUnifiedWorkspace)return;
const KEY="syntax.agent.registry.0.1";
let registry;try{registry=JSON.parse(localStorage.getItem(KEY)||"null")||A.createRegistry();}catch(_){registry=A.createRegistry();}
if(!A.validateRegistry(registry).ok)registry=A.createRegistry();
const root=document.querySelector(".syntax-unified");if(!root)return;
const style=document.createElement("style");style.textContent=`
.u-agent-panel{display:none;border:1px solid var(--u-line);border-radius:12px;background:var(--u-panel);padding:12px;gap:12px}
.u-agent-panel.active{display:grid}.u-agent-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
.u-agent-stat{background:#0d1929;border:1px solid var(--u-line);border-radius:9px;padding:9px}.u-agent-stat b{display:block;font-size:20px}.u-agent-stat span,.u-agent-muted{color:var(--u-muted);font-size:11px}
.u-agent-form{display:grid;grid-template-columns:1fr 1fr;gap:8px}.u-agent-form label{font-size:11px;color:var(--u-muted)}.u-agent-form input,.u-agent-form textarea,.u-agent-form select{width:100%;margin:4px 0;padding:9px;background:#0d1929;color:var(--u-text);border:1px solid var(--u-line);border-radius:8px;font:inherit}.u-agent-form textarea{grid-column:1/-1;min-height:60px}
.u-agent-list{display:grid;gap:7px}.u-agent-task{border:1px solid var(--u-line);border-radius:9px;padding:10px;display:grid;gap:5px}.u-agent-task-head{display:flex;justify-content:space-between;gap:8px;align-items:center}.u-agent-badge{font-size:10px;border:1px solid var(--u-line);border-radius:20px;padding:3px 7px;color:var(--u-muted)}.u-agent-event{font-size:11px;color:var(--u-muted);border-bottom:1px solid var(--u-line);padding:6px 0;overflow-wrap:anywhere}
.u-agent-actions{display:flex;gap:7px;flex-wrap:wrap}.u-agent-warning{border-left:3px solid #d6a64b;padding:8px 10px;background:#2a2418;color:#e8d8b8;font-size:12px}
@media(max-width:520px){.u-agent-form{grid-template-columns:1fr}.u-agent-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
`;document.head.appendChild(style);
const panel=document.createElement("section");panel.className="u-agent-panel";panel.id="uAgentPanel";panel.innerHTML=`
<div class="u-section-head"><b>AGENT ORCHESTRATION · LIVE ACTIVE WORK</b><span id="uAgentRuntimeStatus">RUNTIME NOT CONNECTED</span></div>
<div class="u-agent-warning">To jest lokalny rejestr zadań i podagentów planowanych. Nie uruchamia jeszcze zewnętrznych modeli ani procesów w tle. Status RUNNING może ustawić dopiero podłączony Runtime.</div>
<div class="u-agent-grid"><div class="u-agent-stat"><b id="uAgentTasks">0</b><span>ZADANIA</span></div><div class="u-agent-stat"><b id="uAgentAgents">0</b><span>INSTANCJE AGENTÓW</span></div><div class="u-agent-stat"><b id="uAgentEvents">0</b><span>ZDARZENIA</span></div></div>
<div class="u-agent-actions"><button id="uAgentGrant" class="primary">Udziel / odśwież zgodę ciągłą</button><button id="uAgentRevoke">Cofnij zgodę</button><span class="u-agent-muted" id="uAgentConsent">Brak aktywnej zgody.</span></div>
<div><div class="u-section-head"><b>NOWE ZADANIE · DYNAMICZNY PODAGENT</b><span>Właściciel → Runtime</span></div><div class="u-agent-form"><label>Tytuł zadania<input id="uAgentTitle" maxlength="160" placeholder="np. Zbadaj synchronizację SYNTAX"></label><label>Rola podagenta<select id="uAgentRole"><option value="RESEARCH">Research</option><option value="DEVELOPMENT">Development</option><option value="QUALITY">Quality</option><option value="KNOWLEDGE">Knowledge</option><option value="SECURITY">Security</option><option value="ASTRONOMY">Astronomy</option><option value="CUSTOM">Inna / zadaniowa</option></select></label><textarea id="uAgentDescription" placeholder="Zakres, oczekiwany wynik i ograniczenia zadania"></textarea></div><div class="u-agent-actions"><button id="uAgentCreate" class="primary">Dodaj do kolejki</button></div></div>
<div><div class="u-section-head"><b>REJESTR PROCESÓW</b><span>Trwały zapis lokalny</span></div><div id="uAgentTaskList" class="u-agent-list"></div></div>
<div><div class="u-section-head"><b>STRUMIEŃ ZDARZEŃ</b><span>Audyt i postęp</span></div><div id="uAgentEventList"></div></div>`;
const top=root.querySelector(".u-top");top.appendChild(Object.assign(document.createElement("button"),{textContent:"Agent / Live Work",id:"uAgentToggle"}));
const stage=root.querySelector(".u-stage");stage.insertAdjacentElement("afterend",panel);
const $=id=>document.getElementById(id);
function save(){try{localStorage.setItem(KEY,JSON.stringify(registry));}catch(e){$("uAgentConsent").textContent="Błąd zapisu: "+e.message;}}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(){
 const grant=A.activeGrant(registry);$("uAgentConsent").textContent=grant?"Zgoda aktywna · zakres: "+grant.scopes.join(", "):"Brak aktywnej zgody.";
 $("uAgentTasks").textContent=registry.tasks.length;$("uAgentAgents").textContent=registry.agents.length;$("uAgentEvents").textContent=registry.events.length;
 $("uAgentRuntimeStatus").textContent="RUNTIME NOT CONNECTED";
 $("uAgentTaskList").innerHTML=registry.tasks.slice().reverse().map(t=>{const agent=registry.agents.find(a=>a.task_id===t.task_id);return '<article class="u-agent-task"><div class="u-agent-task-head"><b>'+esc(t.title)+'</b><span class="u-agent-badge">'+esc(t.status)+'</span></div><div class="u-agent-muted">PROCESS '+esc(t.process_id)+' · '+esc(agent?agent.role:"AGENT")+' · '+esc(agent?agent.status:"")+'</div><div class="u-agent-muted">'+esc(t.description||"Brak opisu")+'</div><div class="u-agent-muted">Postęp: '+t.progress+'% · agent: '+esc(agent?agent.display_name:"")+'</div></article>';}).join("")||'<p class="u-agent-muted">Kolejka jest pusta. Po udzieleniu zgody dodaj pierwsze zadanie.</p>';
 $("uAgentEventList").innerHTML=registry.events.slice(-12).reverse().map(e=>'<div class="u-agent-event">'+esc(e.created_at)+' · '+esc(e.type)+' · '+esc(e.entity_id)+'</div>').join("")||'<p class="u-agent-muted">Brak zdarzeń.</p>';
 $("uAgentCreate").disabled=!grant;
}
$("uAgentToggle").addEventListener("click",()=>{panel.classList.toggle("active");$("uAgentToggle").classList.toggle("active",panel.classList.contains("active"));});
$("uAgentGrant").addEventListener("click",()=>{const old=A.activeGrant(registry);if(old)A.revokeAuthorization(registry,old.grant_id);A.grantAuthorization(registry,{ownerId:"OWNER",scopes:["task.orchestration","task.read","task.report"]});save();render();});
$("uAgentRevoke").addEventListener("click",()=>{const g=A.activeGrant(registry);if(g)A.revokeAuthorization(registry,g.grant_id);save();render();});
$("uAgentCreate").addEventListener("click",()=>{try{const result=A.createTask(registry,{title:$("uAgentTitle").value,description:$("uAgentDescription").value,role:$("uAgentRole").value});$("uAgentTitle").value="";$("uAgentDescription").value="";save();render();$("uAgentConsent").textContent="Zadanie "+result.task.task_id+" zapisane. Oczekuje na Runtime."; }catch(e){$("uAgentConsent").textContent=e.message;}});
render();
window.SyntaxAgentWorkspace={getRegistry:()=>A.snapshot(registry),refresh:render};
})();