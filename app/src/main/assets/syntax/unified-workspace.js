(function(){
"use strict";
const E=window.SyntaxCosmosEngine;if(!E)return;
const STORE="syntax.unified.workspace.0.2";
let state;try{state=JSON.parse(localStorage.getItem(STORE)||localStorage.getItem("syntax.unified.workspace.0.1")||"null")||E.createWorkspaceState();}catch(_){state=E.createWorkspaceState();}
state.nodes=Array.isArray(state.nodes)?state.nodes:[];state.relations=Array.isArray(state.relations)?state.relations:[];state.complexes=Array.isArray(state.complexes)?state.complexes:[];E.ensureSyncState(state);
let selectedId=null,corpora=[],messages=[{role:"system",text:"SYNTAX jest gotowy do pracy lokalnej. Wybierz korpus, dodaj obiekty i buduj relacje w tej samej rozmowie. Połączenie z modelem GPT nie jest obecnie aktywne."}];
const $=id=>document.getElementById(id),esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const save=()=>{localStorage.setItem(STORE,JSON.stringify(state));};
const shell=document.createElement("section");shell.className="syntax-unified";shell.innerHTML=`
<header class="u-top"><div><div class="u-brand">SYNTAX <span>LIVE</span></div><div class="u-meta">JEDNA PRZESTRZEŃ · JEDEN GRAF · JEDNA ROZMOWA</div></div><div class="u-stats"><span><b id="uNodes">0</b> węzłów</span><span><b id="uRelations">0</b> relacji</span><span><b id="uComplexes">0</b> kompleksów</span></div></header>
<div class="u-main"><section class="u-visual"><div class="u-view-head"><b>PRZESTRZEŃ WIEDZY</b><span id="uViewMode">GRAF RELACJI</span></div><canvas id="uGraph"></canvas><div class="u-selected" id="uSelected">Wybierz element grafu albo korpus z katalogu.</div><div id="uInspector" class="u-inspector"></div><div class="u-layers"><button data-view="graph" class="active">Graf</button><button data-view="corpora">Korpusy</button><button data-view="complexes">Kompleksy</button></div><div id="uCatalog" class="u-catalog" hidden></div></section>
<aside class="u-chat"><div class="u-chat-head"><div><b>ROZMOWA SYNTAX</b><small id="uAIState">TRYB LOKALNY · GPT NIEPOŁĄCZONY</small></div><button id="uContext">Kontekst</button></div><div id="uMessages" class="u-messages" aria-live="polite"></div><div class="u-suggestions"><button data-prompt="Pokaż korpusy">Korpusy</button><button data-prompt="Pokaż graf">Graf</button><button data-prompt="Pokaż kompleksy">Kompleksy</button></div><form id="uChatForm" class="u-chat-form"><textarea id="uChatInput" rows="2" placeholder="Napisz polecenie lub dodaj myśl…"></textarea><button class="primary" type="submit">Wyślij</button></form><small class="u-chat-note">Polecenia lokalne wykonują zmiany od razu. Rozmowa z modelem GPT wymaga skonfigurowania bezpiecznego połączenia.</small></aside></div>
<footer class="u-footer"><span id="uStatus">Ładowanie wspólnego modelu danych…</span><span>Zmiany zapisywane lokalnie</span></footer>`;
document.body.prepend(shell);document.querySelectorAll("body > header,body > nav,body > #moduleNav,body > .global-entry,body > main").forEach(n=>n.remove());
const canvas=$("uGraph"),ctx=canvas.getContext("2d");
function say(role,text){messages.push({role,text});renderMessages();}
function renderMessages(){$("uMessages").innerHTML=messages.map(m=>'<div class="u-msg '+m.role+'">'+esc(m.text)+'</div>').join("");$("uMessages").scrollTop=$("uMessages").scrollHeight;}
function setStatus(s){$("uStatus").textContent=s;}
function graphData(){return state.nodes.filter(n=>!n.deletedAt);}
let graphPoints=[];
function draw(){
 const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);canvas.width=Math.max(1,r.width*d);canvas.height=Math.max(1,r.height*d);ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,r.width,r.height);
 const ns=graphData(),w=r.width,h=r.height;if(!ns.length){ctx.fillStyle="#91a5bd";ctx.font="14px system-ui";ctx.fillText("Graf jest pusty — dodaj pierwszy element w rozmowie.",18,35);return;}
 const pts=ns.map((n,i)=>({n,x:w/2+Math.cos(i*2*Math.PI/ns.length)*Math.min(w,h)*.34,y:h/2+Math.sin(i*2*Math.PI/ns.length)*Math.min(w,h)*.34}));
 graphPoints=pts;
 const byId=new Map(pts.map(p=>[p.n.id,p]));ctx.lineWidth=1.2;
 state.relations.filter(x=>!x.deletedAt).forEach(rel=>{const a=byId.get(rel.fromId),b=byId.get(rel.toId);if(!a||!b)return;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=rel.status==="FACT"?"#65d6c4":rel.status==="HISTORICAL"?"#8bb7ff":"#b58bd8";ctx.stroke();});
 pts.forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,p.n.id===selectedId?9:6,0,Math.PI*2);ctx.fillStyle=p.n.id===selectedId?"#f5c66b":"#65d6c4";ctx.fill();ctx.fillStyle="#eaf1fa";ctx.font="11px system-ui";ctx.fillText(p.n.label.slice(0,28),p.x+10,p.y-9);});
}
canvas.addEventListener("click",e=>{const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let hit=null,dist=Infinity;graphPoints.forEach(p=>{const d=Math.hypot(p.x-x,p.y-y);if(d<Math.max(18,Math.min(r.width,r.height)*.045)&&d<dist){hit=p;dist=d;}});if(hit){selectedId=hit.n.id;render();say("assistant","Wybrano węzeł „"+hit.n.label+"”. Możesz teraz budować relacje poleceniem „połącz "+hit.n.label+" z nazwa”.");}});
function render(){
 $("uNodes").textContent=graphData().length;$("uRelations").textContent=state.relations.filter(x=>!x.deletedAt).length;$("uComplexes").textContent=state.complexes.filter(x=>!x.deletedAt).length;
 const n=state.nodes.find(x=>x.id===selectedId);$("uSelected").textContent=n?n.label+" · "+n.status+" · "+n.id:"Wybierz element grafu albo korpus z katalogu.";
 const panel=$("uInspector");
 if(!n){panel.innerHTML='<div class="u-inspector-empty">Dotknij węzła na grafie, aby otworzyć jego pełny rekord.</div>';}
 else{const related=state.relations.filter(r=>!r.deletedAt&&(r.fromId===n.id||r.toId===n.id));panel.innerHTML='<form id="uNodeForm" class="u-node-form"><div class="u-inspector-title"><b>REKORD WĘZŁA</b><span>REV '+Number(n.revision||1)+'</span></div><label>ID<input value="'+esc(n.id)+'" disabled></label><div class="u-form-grid"><label>Nazwa<input name="label" required value="'+esc(n.label)+'"></label><label>Typ<input name="type" value="'+esc(n.type||"CONCEPT")+'"></label></div><label>Opis / definicja<textarea name="description" rows="3">'+esc(n.description||"")+'</textarea></label><div class="u-form-grid"><label>Status epistemiczny<select name="status">'+E.STATUSES.map(s=>'<option value="'+s+'"'+(n.status===s?' selected':'')+'>'+s+'</option>').join("")+'</select></label><label>ID korpusu<input name="corpusId" value="'+esc(n.corpusId||"")+'"></label></div><label>Domeny (jedna na linię)<textarea name="domainIds" rows="2">'+esc((n.domainIds||[]).join("\n"))+'</textarea></label><label>Źródła / identyfikatory źródeł (jedno na linię)<textarea name="sourceIds" rows="2">'+esc((n.sourceIds||[]).join("\n"))+'</textarea></label><label>Proweniencja (JSON)<textarea name="provenance" rows="3">'+esc(JSON.stringify(n.provenance||[],null,2))+'</textarea></label><label>Założenia (jedno na linię)<textarea name="assumptions" rows="2">'+esc((n.assumptions||[]).join("\n"))+'</textarea></label><label>Tagi (jedno na linię)<textarea name="tags" rows="2">'+esc((n.tags||[]).join("\n"))+'</textarea></label><label>Reprezentacje / atrybuty (JSON)<textarea name="representations" rows="3">'+esc(JSON.stringify({representations:n.representations||{},attributes:n.attributes||{}},null,2))+'</textarea></label><div class="u-inspector-relations"><b>POWIĄZANIA · '+related.length+'</b>'+related.map(r=>'<div>'+esc(state.nodes.find(x=>x.id===(r.fromId===n.id?r.toId:r.fromId))?.label||"brak")+' · '+esc(r.type)+' · '+esc(r.status)+'</div>').join("")+'</div><button class="primary" type="submit">Zapisz rekord</button></form>';}
 draw();
}
function addNode(label,description,status="UNVERIFIED"){const n=E.addNode(state,{label,type:"CONCEPT",description:description||"",status,sourceIds:[]});selectedId=n.id;save();render();return n;}
function showCorpora(){ $("uViewMode").textContent="KATALOG KORPUSÓW";$("uCatalog").hidden=false;$("uGraph").hidden=true;$("uCatalog").innerHTML=corpora.map(c=>'<article><b>'+esc(c.label)+'</b><small>'+esc(c.type)+' · '+esc(c.status)+'</small><p>'+esc(c.description)+'</p><button data-corpus="'+esc(c.id)+'">Dodaj do grafu</button></article>').join("");}
function showGraph(){ $("uViewMode").textContent="GRAF RELACJI";$("uCatalog").hidden=true;$("uGraph").hidden=false;draw();}
function showComplexes(){ $("uViewMode").textContent="KOMPLEKSY";$("uCatalog").hidden=false;$("uGraph").hidden=true;$("uCatalog").innerHTML=state.complexes.filter(x=>!x.deletedAt).map(c=>'<article><b>'+esc(c.label)+'</b><small>'+c.nodeIds.length+' węzłów · '+c.relationIds.length+' relacji</small><p>'+esc(c.description||"Bez opisu")+'</p></article>').join("")||"<p>Nie utworzono jeszcze kompleksów. Wybierz węzły w grafie i użyj polecenia „utwórz kompleks”.</p>";}
function handle(text){
 const q=text.trim();if(!q)return; say("user",q);
 let m;
 if(/^(pokaż|pokaz) (korpusy|katalog)$/i.test(q)){showCorpora();say("assistant","Otworzyłem katalog korpusów. Wybierz zbiór, aby dodać go jako węzeł do wspólnego grafu.");return;}
 if(/^(pokaż|pokaz) graf$/i.test(q)){showGraph();say("assistant","Widok grafu jest aktywny. Węzły i zapisane relacje są rysowane z bieżącego stanu danych.");return;}
 if(/^(pokaż|pokaz) kompleksy$/i.test(q)){showComplexes();say("assistant","Otworzyłem listę kompleksów zapisanych w bieżącym obszarze roboczym.");return;}
 if((m=q.match(/^(?:dodaj|utwórz) węzeł:?\s*(.+)$/i))){const n=addNode(m[1]);say("assistant","Dodano węzeł „"+n.label+"” do grafu i zapisano go lokalnie.");return;}
 if((m=q.match(/^połącz\s+(.+?)\s+(?:z|->)\s+(.+?)(?:\s+typ:\s*(\w+))?$/i))){const a=state.nodes.find(n=>n.label.toLowerCase()===m[1].toLowerCase()),b=state.nodes.find(n=>n.label.toLowerCase()===m[2].toLowerCase());if(!a||!b){say("assistant","Nie znalazłem obu węzłów. Nazwy muszą odpowiadać istniejącym rekordom.");return;}const rel=E.addRelation(state,{fromId:a.id,toId:b.id,type:m[3]||"RELATED_TO",status:"HYPOTHESIS",rule:"Relacja dodana poleceniem użytkownika; wymaga uzasadnienia i źródła."});save();render();say("assistant","Zapisano relację "+a.label+" → "+b.label+". Oznaczyłem ją jako hipotezę, bez automatycznego uznawania związku za fakt.");return;}
 if((m=q.match(/^utwórz kompleks:?\s*(.+)$/i))){const c=E.addComplex(state,{label:m[1],nodeIds:state.nodes.filter(n=>!n.deletedAt).map(n=>n.id),relationIds:state.relations.filter(x=>!x.deletedAt).map(x=>x.id)});save();render();showComplexes();say("assistant","Utworzyłem kompleks „"+c.label+"” z aktualnych węzłów i relacji.");return;}
 if((m=q.match(/^wybierz:?\s*(.+)$/i))){const n=state.nodes.find(x=>x.label.toLowerCase()===m[1].toLowerCase());if(n){selectedId=n.id;showGraph();render();say("assistant","Wybrano „"+n.label+"”.");}else say("assistant","Nie znalazłem takiego węzła.");return;}
 say("assistant","To polecenie nie zostało wykonane. Dostępne teraz: „pokaż korpusy”, „pokaż graf”, „pokaż kompleksy”, „dodaj węzeł: nazwa”, „połącz nazwa z nazwa”, „utwórz kompleks: nazwa”, „wybierz: nazwa”. To lokalny interpreter, nie odpowiedź modelu GPT.");
}
$("uChatForm").addEventListener("submit",e=>{e.preventDefault();const v=$("uChatInput").value;$("uChatInput").value="";handle(v);});
shell.addEventListener("submit",e=>{if(e.target.id!=="uNodeForm")return;e.preventDefault();const form=e.target,n=state.nodes.find(x=>x.id===selectedId);if(!n)return;try{const fd=new FormData(form),json=JSON.parse(String(fd.get("representations")||"{}"));const patch={label:String(fd.get("label")||"").trim(),type:String(fd.get("type")||"CONCEPT").trim(),description:String(fd.get("description")||""),status:String(fd.get("status")||"UNVERIFIED"),corpusId:String(fd.get("corpusId")||"").trim()||null,domainIds:String(fd.get("domainIds")||"").split("\n").map(x=>x.trim()).filter(Boolean),sourceIds:String(fd.get("sourceIds")||"").split("\n").map(x=>x.trim()).filter(Boolean),provenance:Array.isArray(JSON.parse(String(fd.get("provenance")||"[]")))?JSON.parse(String(fd.get("provenance")||"[]")):[],assumptions:String(fd.get("assumptions")||"").split("\n").map(x=>x.trim()).filter(Boolean),tags:String(fd.get("tags")||"").split("\n").map(x=>x.trim()).filter(Boolean),representations:json.representations||{},attributes:json.attributes||{}};if(!patch.label)throw new Error("Nazwa nie może być pusta.");E.recordLocalUpdate(state,"Node",n.id,patch);save();render();setStatus("Zapisano rekord "+n.id+" · rewizja "+state.nodes.find(x=>x.id===n.id).revision);say("assistant","Zapisano pełny rekord węzła. Zmiana trafiła do historii i kolejki lokalnej synchronizacji.");}catch(err){setStatus("Nie zapisano rekordu: "+err.message);}},true);
shell.addEventListener("click",e=>{const p=e.target.closest("[data-prompt]");if(p){handle(p.dataset.prompt);return;}const v=e.target.closest("[data-view]");if(v){document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b===v));if(v.dataset.view==="graph")showGraph();if(v.dataset.view==="corpora")showCorpora();if(v.dataset.view==="complexes")showComplexes();return;}const c=e.target.closest("[data-corpus]");if(c){const item=corpora.find(x=>x.id===c.dataset.corpus);if(!item)return;const n=addNode(item.label,item.description,"UNVERIFIED");say("assistant","Dodano korpus „"+item.label+"” jako węzeł katalogowy. Status pozostaje niezweryfikowany; zawartość źródłowa tego korpusu nie jest jeszcze zaimportowana.");showGraph();return;}});
$("uContext").addEventListener("click",()=>{const text=JSON.stringify({nodes:state.nodes,relations:state.relations,complexes:state.complexes},null,2);if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>setStatus("Skopiowano kontekst grafu."),()=>setStatus("Nie udało się skopiować kontekstu."));else setStatus("Schowek niedostępny w tym WebView.");});
function importKnowledgeSeed(seed){
 if(!seed||!Array.isArray(seed.nodes))throw new Error("Nieprawidłowy plik knowledge-seed.json.");
 const version=String(seed.dataset_id||"SYNTAX-KNOWLEDGE");
 if(state.knowledgeSeedVersion===version)return {added:0,relations:0,skipped:true};
 const nodeIds=new Set(seed.nodes.map(x=>x.id));
 if(nodeIds.size!==seed.nodes.length)throw new Error("Seed zawiera powtórzone identyfikatory węzłów.");
 for(const item of seed.nodes){for(const target of item.related_node_ids||[])if(!nodeIds.has(target))throw new Error("Nieznany cel relacji "+target+" w "+item.id);}
 const snapshot=JSON.parse(JSON.stringify(state));
 try{
  const existing=new Set(state.nodes.map(n=>n.id)),added=[];
  for(const item of seed.nodes){
   if(existing.has(item.id))continue;
   const epistemic=String(item.epistemic_status||"");
   const status=epistemic.startsWith("MATHEMATICAL")||epistemic==="PROVED_RESULT"?"MATHEMATICAL":epistemic==="HISTORICAL"?"HISTORICAL":epistemic==="TRADITIONAL"?"TRADITIONAL":"UNVERIFIED";
   const n=E.addNode(state,{id:item.id,label:item.title,type:item.kind||"CONCEPT",description:item.definition||"",status,sourceIds:(item.provenance||[]).map(p=>p.source_id).filter(Boolean),domainIds:item.domain_ids||[],provenance:item.provenance||[],assumptions:item.assumptions||[],tags:item.tags||[],representations:item.representations||{},attributes:{seed_record_id:item.id,kind:item.kind||"CONCEPT"},corpusId:version});
   added.push(n);existing.add(item.id);
  }
  const relExisting=new Set(state.relations.map(r=>r.id)),seenPairs=new Set();let relationCount=0;
  for(const item of seed.nodes){
   for(const target of item.related_node_ids||[]){
    if(item.id===target)continue;
    const pair=[item.id,target].sort().join("::");
    if(seenPairs.has(pair))continue;
    seenPairs.add(pair);
    const id="seed-rel-"+pair.replace(/[^a-zA-Z0-9_-]/g,"-");
    if(relExisting.has(id))continue;
    E.addRelation(state,{id,fromId:item.id,toId:target,type:"RELATED_TO",status:"HYPOTHESIS",rule:"Powiązanie zadeklarowane w korpusie seed. To relacja koncepcyjna do weryfikacji, nie dowód zależności historycznej.",sourceIds:(item.provenance||[]).map(p=>p.source_id).filter(Boolean)});
    relationCount++;
   }
  }
  state.knowledgeSeedVersion=version;save();render();return {added:added.length,relations:relationCount,skipped:false};
 }catch(error){
  Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,snapshot);throw error;
 }
}
fetch("./knowledge-seed.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json();}).then(seed=>{const result=importKnowledgeSeed(seed);setStatus(result.skipped?"Korpus wiedzy "+seed.nodes.length+" rekordów jest już zaimportowany.":"Zaimportowano "+result.added+" węzłów i "+result.relations+" relacji z korpusu wiedzy.");if(result.added)say("assistant","Korpus wiedzy SYNTAX: dodano "+result.added+" rekordów i "+result.relations+" jawnych powiązań do wspólnego grafu. Statusy i zastrzeżenia zachowano.");}).catch(e=>setStatus("Błąd importu korpusu wiedzy: "+e.message));
fetch("./corpus-registry.json",{cache:"no-store"}).then(r=>r.json()).then(j=>{corpora=Array.isArray(j.corpora)?j.corpora:[];setStatus("Załadowano "+corpora.length+" kontenerów korpusów; ich statusy i braki są jawnie widoczne.");}).catch(()=>setStatus("Nie udało się załadować katalogu korpusów."));
window.addEventListener("resize",draw);render();renderMessages();
window.SyntaxUnifiedWorkspace={getState:()=>JSON.parse(JSON.stringify(state)),addNode,command:handle,selectNode:id=>{if(state.nodes.some(n=>n.id===id)){selectedId=id;render();}}};
})();