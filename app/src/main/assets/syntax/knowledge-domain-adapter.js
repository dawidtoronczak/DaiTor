(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.SyntaxKnowledgeAdapter=factory();})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function clone(v){return JSON.parse(JSON.stringify(v));}
function status(s){const x=String(s||"").toUpperCase();if(x.startsWith("MATHEMATICAL")||x==="PROVED_RESULT"||x==="THEOREM"||x==="COMPUTATIONALLY_VERIFIED")return "MATHEMATICAL";if(x.includes("HISTORICAL"))return "HISTORICAL";if(x.includes("TRADITIONAL"))return "TRADITIONAL";if(x==="HYPOTHESIS"||x==="INTERPRETATION"||x==="ANALOGY")return "HYPOTHESIS";return "UNVERIFIED";}
function toDomainGraph(seed,workspaceId){
 const D=globalThis.SyntaxDomainCore;if(!D)throw new Error("SYNTAX_DOMAIN_CORE_REQUIRED");
 if(!seed||!Array.isArray(seed.nodes))throw new Error("INVALID_KNOWLEDGE_SEED");
 const ws=workspaceId||"default",records=[],corpusId=String(seed.dataset_id||"syntax-knowledge-corpus").replace(/[^A-Za-z0-9._:-]/g,"-");
 const corpus=D.createCorpus({id:corpusId,workspace_id:ws,title:seed.dataset_id||"SYNTAX Knowledge",description:seed.notice||"Korpus wiedzy SYNTAX",corpus_type:"KNOWLEDGE",epistemic_status:"UNVERIFIED"});
 corpus.attributes={seed_schema_version:seed.schema_version,status:seed.status,notice:seed.notice||"",provenance_policy:seed.provenance_policy||"",source_seed:clone(seed)};
 records.push(corpus);
 const sources=new Map();
 for(const n of seed.nodes){
  for(const p of n.provenance||[]){if(!p.source_id)continue;if(!sources.has(p.source_id)){const id=String(p.source_id).replace(/[^A-Za-z0-9._:-]/g,"-");sources.set(p.source_id,id);records.push(D.createSource({id,workspace_id:ws,title:p.source_id,citation:p.locator||p.source_type||"Source reference",uri:/^https?:\/\//.test(p.locator||"")?p.locator:null,description:p.claim_scope||"",epistemic_status:"UNVERIFIED"}));}}
 }
 const known=new Set(seed.nodes.map(n=>n.id));
 for(const n of seed.nodes){
  const sourceIds=(n.provenance||[]).map(p=>sources.get(p.source_id)).filter(Boolean);
  records.push(D.createNode({id:n.id,workspace_id:ws,title:n.title,description:n.definition||"",epistemic_status:status(n.epistemic_status),source_ids:sourceIds,tags:n.tags||[],attributes:{knowledge_kind:n.kind,domain_ids:n.domain_ids||[],subdomain_ids:n.subdomain_ids||[],symbols:n.symbols||[],formula:n.formula??null,assumptions:n.assumptions||[],properties:n.properties||[],examples:n.examples||[],counterexamples:n.counterexamples||[],version:n.version||null,provenance:n.provenance||[],related_node_ids:n.related_node_ids||[],corpus_id:corpusId,original_epistemic_status:n.epistemic_status||"UNVERIFIED"}}));
 }
 let edgeIndex=0;
 for(const n of seed.nodes)for(const target of n.related_node_ids||[]){if(!known.has(target))continue;records.push(D.createRelation({id:"knowledge-rel-"+(++edgeIndex),workspace_id:ws,title:n.id+" → "+target,description:"Powiązanie zadeklarowane w polu related_node_ids; bez dodatkowej interpretacji.",from_id:n.id,to_id:target,relation_type:"RELATED_TO",directed:true,epistemic_status:"UNVERIFIED",source_ids:(n.provenance||[]).map(p=>sources.get(p.source_id)).filter(Boolean)}));}
 const validation=D.validateGraph(records);
 return {schema_version:D.VERSION,workspace_id:ws,source_model:seed.dataset_id||"SYNTAX-KNOWLEDGE",records,validation,valid:validation.valid};
}
function importDomainGraph(graph){
 const D=globalThis.SyntaxDomainCore;if(!D)throw new Error("SYNTAX_DOMAIN_CORE_REQUIRED");
 const v=D.validateGraph(graph&&graph.records||[]);if(!v.valid)throw new Error("INVALID_DOMAIN_GRAPH:"+JSON.stringify(v.errors));
 const corpus=(graph.records||[]).find(r=>r.type==="CORPUS"&&r.attributes&&r.attributes.source_seed);
 if(!corpus)throw new Error("KNOWLEDGE_SEED_SNAPSHOT_MISSING");
 return clone(corpus.attributes.source_seed);
}
return {toDomainGraph,importDomainGraph,status};
});