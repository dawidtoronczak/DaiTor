(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.SyntaxMindAdapter=factory();})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function clone(v){return JSON.parse(JSON.stringify(v));}
function toDomainGraph(blueprint,workspaceId){
 const D=globalThis.SyntaxDomainCore;if(!D)throw new Error("SYNTAX_DOMAIN_CORE_REQUIRED");
 if(!blueprint||!blueprint.mind||!Array.isArray(blueprint.perspectives))throw new Error("INVALID_MIND_BLUEPRINT");
 const ws=workspaceId||"default",records=[];
 const proposal=blueprint.mind.assistant_proposal||{},proposalStatus=proposal.status==="assistant_proposal_not_confirmed_as_user_final"?"HYPOTHESIS":"UNVERIFIED";
 const corpus=D.createCorpus({id:"syntax-mind-model",workspace_id:ws,title:"SYNTAX MIND — model poznawczy",description:"Model MIND odtworzony z Blueprint; elementy propozycyjne pozostają jawnie oznaczone.",corpus_type:"COGNITIVE_MODEL",epistemic_status:"UNVERIFIED"});
 corpus.attributes={role:blueprint.mind.role||null,human_relation:clone(blueprint.mind.human_relation||[]),assistant_proposal:clone(proposal),proposal_status:proposalStatus,perspectives:clone(blueprint.perspectives)};
 records.push(corpus);
 for(const p of blueprint.perspectives)records.push(D.createNode({id:"mind-perspective-"+String(p.id).toLowerCase(),workspace_id:ws,title:p.label,description:"Perspektywa modelu SYNTAX: "+p.id,epistemic_status:"UNVERIFIED",attributes:{perspective_id:p.id,model:"MIND"}}));
 for(const scale of proposal.scales||[])records.push(D.createNode({id:"mind-scale-"+String(scale).toLowerCase(),workspace_id:ws,title:scale,description:"Skala operacyjna proponowana w blueprint MIND.",epistemic_status:proposalStatus,attributes:{dimension:"scale",proposal_only:true}}));
 for(const operation of proposal.operations||[])records.push(D.createNode({id:"mind-operation-"+String(operation).toLowerCase(),workspace_id:ws,title:operation,description:"Operacja poznawcza proponowana w blueprint MIND.",epistemic_status:proposalStatus,attributes:{dimension:"operation",proposal_only:true}}));
 if(proposal.formula)records.push(D.createRule({id:"mind-proposal-formula",workspace_id:ws,title:"Proponowana formuła MIND: "+proposal.formula,description:"Formuła nie została potwierdzona jako ostateczna specyfikacja użytkownika.",rule_type:"MODEL_PROPOSAL",expression:proposal.formula,inputs:proposal.scales||[],outputs:proposal.operations||[],epistemic_status:"HYPOTHESIS"}));
 const validation=D.validateGraph(records);
 return {schema_version:D.VERSION,workspace_id:ws,source_model:"SYNTAX-MIND-BLUEPRINT",records,validation,valid:validation.valid};
}
function importBlueprintSnapshot(graph){
 const D=globalThis.SyntaxDomainCore;if(!D)throw new Error("SYNTAX_DOMAIN_CORE_REQUIRED");
 const v=D.validateGraph(graph&&graph.records||[]);if(!v.valid)throw new Error("INVALID_DOMAIN_GRAPH:"+JSON.stringify(v.errors));
 const corpus=(graph.records||[]).find(r=>r.type==="CORPUS"&&r.id==="syntax-mind-model");
 if(!corpus)throw new Error("MIND_MODEL_SNAPSHOT_MISSING");
 return {role:corpus.attributes.role,human_relation:clone(corpus.attributes.human_relation),assistant_proposal:clone(corpus.attributes.assistant_proposal),perspectives:clone(corpus.attributes.perspectives),proposal_status:corpus.attributes.proposal_status};
}
return {toDomainGraph,importBlueprintSnapshot};
});