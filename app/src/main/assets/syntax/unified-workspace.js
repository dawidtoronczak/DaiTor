(function(){
"use strict";
const E=window.SyntaxCosmosEngine;if(!E)return;
const STORE="syntax.unified.workspace.0.1";
let state;try{state=JSON.parse(localStorage.getItem(STORE)||"null")||E.createWorkspaceState();}catch(_){state=E.createWorkspaceState();}
state.layers=Object.assign({astronomy:true,correlations:true,symbolic:false},state.layers||{});
state.nodes=Array.isArray(state.nodes)?state.nodes:[];state.relations=Array.isArray(state.relations)?state.relations:[];state.complexes=Array.isArray(state.complexes)?state.complexes:[];E.ensureSyncState(state);
let selectedId=null,opacity=53,undoStack=[];
const $=id=>document.getElementById(id);
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(state));}catch(e){status("Nie udało się zapisać lokalnego stanu: "+e.message);}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shell=document.createElement("section");shell.className="syntax-unified";shell.setAttribute("aria-label","SYNTAX Unified Workspace");
shell.innerHTML=`
<header class="u-top"><div><div class="u-brand">SYNTAX <span>0.3</span></div><div class="u-meta">UNIFIED WORKSPACE · jeden stan, wiele silników</div></div><div class="u-tools"><button data-u="chatgpt">ChatGPT</button><button data-u="github">Kod GitHub</button><button data-u="new">+ Węzeł</button><button data-u="complex">Kompleks</button><button data-u="undo" disabled>Cofnij</button><button data-u="legacy">Narzędzia</button></div></header>
<div class="u-stage"><canvas id="uSky" aria-label="Schematyczna przestrzeń nieba"></canvas><div class="u-stage-label"><strong>COSMOS VIEW</strong><span>Przestrzeń astronomiczna · renderer demonstracyjny</span></div>
<aside class="u-object-panel"><b>WARSTWY</b><div class="u-layers">
<label><input type="checkbox" data-layer="astronomy" checked> Niebo</label><label><input type="checkbox" data-layer="correlations" checked> Relacje</label><label><input type="checkbox" data-layer="symbolic"> Symbolika</label></div>
<div class="u-opacity"><label for="uOpacity">Przezroczystość projekcji <output id="uOpacityValue">53%</output></label><input id="uOpacity" type="range" min="0" max="100" value="53"></div>
<div class="u-object-card" id="uObjectCard"><b>OBIEKT</b><p id="uSelection">Nie wybrano obiektu.</p><button id="uEdit" disabled>Edytuj kontekstowo</button></div></aside>
<div class="u-stage-foot"><span>Gwiazdy są tłem testowym — brak katalogu i efemeryd.</span><span id="uStatus">Dane demonstracyjne.</span></div></div>
<div class="u-lower"><section class="u-records"><div class="u-section-head"><b>OBIEKTY W PRZESTRZENI</b><span id="uCount">0 rekordów</span></div><div id="uRecordList" class="u-record-list"></div></section>
<section class="u-editor" id="uEditor" hidden><div class="u-section-head"><b>EDYTOR KONTEKSTOWY</b><button id="uCloseEditor" aria-label="Zamknij edytor">×</button></div><label>Nazwa<input id="uEditName" maxlength="160"></label><label>Opis<textarea id="uEditDescription" rows="2" maxlength="4000"></textarea></label><label>Status<select id="uEditStatus"><option>UNVERIFIED</option><option>FACT</option><option>HISTORICAL</option><option>MATHEMATICAL</option><option>TRADITIONAL</option><option>HYPOTHESIS</option></select></label><label>Źródła — identyfikatory, oddzielone przecinkami<input id="uEditSources" placeholder="np. Gaia-DR3, SIMBAD"></label><div class="u-editor-actions"><button id="uSaveEdit" class="primary">Zapisz zmianę</button><button id="uCancelEdit">Anuluj</button></div></section></div>
<div class="u-data"><div class="u-stat"><b id="uNodes">0</b><span>WĘZŁY</span></div><div class="u-stat"><b id="uRelations">0</b><span>RELACJE</span></div><div class="u-stat"><b id="uComplexes">0</b><span>KOMPLEKSY</span></div><div class="u-stat"><b id="uHistory">0</b><span>ZMIANY</span></div></div>
<div class="u-command"><input id="uCommand" aria-label="Polecenie SYNTAX" placeholder="Polecenie… np. dodaj węzeł: Saturn"><button id="uRun" class="primary">Wykonaj</button></div>
<div class="u-command-hint">Polecenia lokalne · GPT wymaga jeszcze bezpiecznego połączenia z bramą AI.</div>
<details class="u-legacy" id="uLegacy"><summary>Dotychczasowe moduły SYNTAX — zachowane</summary></details>`;
document.body.prepend(shell);
const legacyNodes=["nav","moduleNav","globalEntry"].map(id=>$(id)).filter(Boolean);const oldMain=document.querySelector("main");if(oldMain)legacyNodes.push(oldMain);legacyNodes.forEach(n=>$("uLegacy").appendChild(n));$("uLegacy").open=false;document.querySelector("body > header")?.remove();
const canvas=$("uSky"),ctx=canvas.getContext("2d");
function status(s){$("uStatus").textContent=s;}
function handoffContext(){
 const n=state.nodes.find(x=>x.id===selectedId);
 const context={workspace:"SYNTAX Unified Workspace 0.3",repository:"https://github.com/dawidtoronczak/DaiTor",branch:"feat/syntax-unified-workspace-cosmos-0.3",selectedNode:n?{id:n.id,label:n.label,type:n.type,status:n.status,description:n.description,sourceIds:n.sourceIds}:null,counts:{nodes:state.nodes.length,relations:state.relations.length,complexes:state.complexes.length},task:"Kontynuuj pracę nad SYNTAX. Zachowaj istniejący kontekst, oddziel fakty od hipotez i nie scalaj zmian bez zgody."};
 return "Kontekst SYNTAX — przekazany z aplikacji\\n"+JSON.stringify(context,null,2);
}
function openExternal(url){
 if(window.SyntaxNativeBridge&&typeof window.SyntaxNativeBridge.openExternal==="function"){window.SyntaxNativeBridge.openExternal(url);return true;}
 const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";a.click();return false;
}
function sendToChatGPT(){
 const payload=handoffContext();
 if(window.SyntaxNativeBridge&&typeof window.SyntaxNativeBridge.shareContext==="function"){window.SyntaxNativeBridge.shareContext(payload);status("Przekazuję kontekst przez systemowe menu udostępniania.");}
 else{openExternal("https://chatgpt.com/");status("Otworzono ChatGPT. Skorzystaj z funkcji udostępniania urządzenia, aby przekazać kontekst.");}
}
function snapshot(){undoStack.push(JSON.stringify(state));if(undoStack.length>30)undoStack.shift();document.querySelector("[data-u=undo]").disabled=false;}
function draw(){const r=canvas.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.max(1,Math.floor(r.width*d));canvas.height=Math.max(1,Math.floor(r.height*d));ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,r.width,r.height);let seed=271828;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};if(state.layers.astronomy){for(let i=0;i<180;i++){const x=rnd()*r.width,y=rnd()*r.height,rad=.35+rnd()*1.25;ctx.beginPath();ctx.arc(x,y,rad,0,Math.PI*2);ctx.fillStyle="rgba(220,235,255,"+(.18+rnd()*.65)+")";ctx.fill();}}if(state.layers.correlations){ctx.strokeStyle="rgba(100,190,210,"+(opacity/100*.35)+")";for(let i=1;i<6;i++){ctx.beginPath();ctx.moveTo(r.width*i/6,0);ctx.lineTo(r.width*i/6,r.height);ctx.stroke();}for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(0,r.height*i/4);ctx.lineTo(r.width,r.height*i/4);ctx.stroke();}}if(state.layers.symbolic){ctx.beginPath();ctx.arc(r.width/2,r.height/2,Math.min(r.width,r.height)*.22,0,Math.PI*2);ctx.strokeStyle="rgba(101,214,196,"+(opacity/100)+")";ctx.lineWidth=2;ctx.stroke();}}
function render(){ $("uNodes").textContent=state.nodes.length;$("uRelations").textContent=state.relations.length;$("uComplexes").textContent=state.complexes.length;$("uHistory").textContent=state.history.length;$("uCount").textContent=state.nodes.length+" rekordów";$("uOpacityValue").textContent=opacity+"%";document.querySelectorAll("[data-layer]").forEach(b=>b.checked=!!state.layers[b.dataset.layer]);$("uRecordList").innerHTML=state.nodes.map(n=>'<button class="u-record '+(n.id===selectedId?'selected':'')+'" data-select="'+esc(n.id)+'"><b>'+esc(n.label)+'</b><small>'+esc(n.status)+' · '+esc(n.type)+'</small></button>').join("")||'<p class="u-empty">Brak obiektów. Dodaj pierwszy węzeł, aby rozpocząć budowę grafu.</p>';const n=state.nodes.find(x=>x.id===selectedId);$("uSelection").textContent=n?n.label+" · "+n.status+" · "+n.id:"Nie wybrano obiektu.";$("uEdit").disabled=!n;document.querySelector("[data-u=undo]").disabled=!undoStack.length;draw();}
function addNode(label){if(!label||!label.trim())return; snapshot();const n=E.addNode(state,{label:label.trim(),type:"CONCEPT",status:"UNVERIFIED",description:"",sourceIds:[]});save();selectedId=n.id;render();status("Utworzono węzeł: "+n.label);}
function openEditor(){const n=state.nodes.find(x=>x.id===selectedId);if(!n)return;$("uEditName").value=n.label;$("uEditDescription").value=n.description||"";$("uEditStatus").value=n.status||"UNVERIFIED";$("uEditSources").value=(n.sourceIds||[]).join(", ");$("uEditor").hidden=false;$("uEditName").focus();}
function closeEditor(){$("uEditor").hidden=true;}
function saveEditor(){const n=state.nodes.find(x=>x.id===selectedId);if(!n)return;const label=$("uEditName").value.trim();if(!label){status("Nazwa obiektu nie może być pusta.");return;}snapshot();E.recordLocalUpdate(state,"Node",n.id,{label,description:$("uEditDescription").value.trim(),status:$("uEditStatus").value,sourceIds:$("uEditSources").value.split(",").map(x=>x.trim()).filter(Boolean)});save();render();closeEditor();status("Zapisano zmianę rekordu.");}
function runCommand(){const input=$("uCommand"),r=E.applyCommand(state,input.value);if(!r.ok){status(r.message);return;}if(r.action==="VIEW_COSMOS")status(r.message);if(r.action==="SET_OPACITY"){opacity=r.value;$("uOpacity").value=opacity;status(r.message);draw();}if(r.action==="SET_LAYER"){snapshot();state.layers[r.layer]=r.value;save();status(r.message);}if(r.action==="ADD_NODE")addNode(r.label);render();input.value="";}
shell.addEventListener("click",e=>{const sel=e.target.closest("[data-select]");if(sel){selectedId=sel.dataset.select;render();return;}const b=e.target.closest("[data-u]");if(!b)return;if(b.dataset.u==="chatgpt"){sendToChatGPT();return;}if(b.dataset.u==="github"){openExternal("https://github.com/dawidtoronczak/DaiTor/tree/feat/syntax-unified-workspace-cosmos-0.3/app/src/main/assets/syntax");return;}if(b.dataset.u==="new"){const label=window.prompt("Nazwa nowego węzła:");if(label)addNode(label);}if(b.dataset.u==="complex"){if(!state.nodes.length){status("Najpierw dodaj co najmniej jeden węzeł.");return;}const label=window.prompt("Nazwa kompleksu:");if(label){snapshot();const c=E.addComplex(state,{label,nodeIds:state.nodes.map(n=>n.id)});save();render();status("Utworzono kompleks "+c.label);}}if(b.dataset.u==="legacy")$("uLegacy").open=!$("uLegacy").open;if(b.dataset.u==="undo"&&undoStack.length){state=JSON.parse(undoStack.pop());save();render();status("Cofnięto ostatnią zmianę.");}});
document.querySelectorAll("[data-layer]").forEach(b=>b.addEventListener("change",()=>{snapshot();state.layers[b.dataset.layer]=b.checked;save();render();status("Zmieniono widoczność warstwy.");}));
$("uOpacity").addEventListener("input",e=>{opacity=Number(e.target.value);$("uOpacityValue").textContent=opacity+"%";draw();});
$("uRun").addEventListener("click",runCommand);$("uCommand").addEventListener("keydown",e=>{if(e.key==="Enter")runCommand();});
$("uEdit").addEventListener("click",openEditor);$("uCloseEditor").addEventListener("click",closeEditor);$("uCancelEdit").addEventListener("click",closeEditor);$("uSaveEdit").addEventListener("click",saveEditor);
window.addEventListener("resize",draw);render();
window.SyntaxUnifiedWorkspace={getState:()=>JSON.parse(JSON.stringify(state)),addNode,command:runCommand,openLegacy:()=>{$("uLegacy").open=true;},selectNode:id=>{if(state.nodes.some(n=>n.id===id)){selectedId=id;render();}}};
})();