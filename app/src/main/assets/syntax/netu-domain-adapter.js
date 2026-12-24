(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.SyntaxNetuAdapter=factory();})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function clone(value){return JSON.parse(JSON.stringify(value));}
function toDomainGraph(seed,workspaceId){
 const D=globalThis.SyntaxDomainCore;
 if(!D)throw new Error("SYNTAX_DOMAIN_CORE_REQUIRED");
 if(!seed||!Array.isArray(seed.axes)||!Array.isArray(seed.matrix))throw new Error("INVALID_NETU_SEED");
 const ws=workspaceId||"default", records=[];
 const corpus=D.createCorpus({id:"netu-core-0.2",workspace_id:ws,title:seed.title||"NETU Core",description:"Ośmiościan: osie, macierz relacji i projekcja.",corpus_type:"MATHEMATICAL",epistemic_status:"MATHEMATICAL"});
 corpus.attributes={model_id:seed.model_id||null,schema_version:seed.schema_version,netu_seed:clone(seed)};
 records.push(corpus);
 const axisIds=new Map();
 for(const axis of seed.axes){
  const id="netu-axis-"+String(axis.id).replace("+","plus-").replace("-","minus-").toLowerCase();
  axisIds.set(axis.id,id);
  records.push(D.createNode({id,workspace_id:ws,title:axis.label,description:"Oś "+axis.id+"; przeciwna: "+axis.opposite,epistemic_status:"MATHEMATICAL",attributes:{netu_axis_id:axis.id,opposite:axis.opposite,corpus_id:corpus.id}}));
 }
 for(let i=0;i<seed.axes.length;i++)for(let j=i+1;j<seed.axes.length;j++){
  const value=seed.matrix?.[i]?.[j];
  if(value===1||value===-1){
   const a=seed.axes[i],b=seed.axes[j];
   records.push(D.createRelation({id:"netu-rel-"+i+"-"+j,workspace_id:ws,title:a.id+" ↔ "+b.id,description:"Wartość macierzy NETU: "+value,from_id:axisIds.get(a.id),to_id:axisIds.get(b.id),relation_type:value===-1?"OPPOSITE":"ALIGNED",directed:false,epistemic_status:"MATHEMATICAL"}));
  }
 }
 if(seed.projection){
  const rule=D.createRule({id:"netu-projection-rule",workspace_id:ws,title:"Projekcja NETU: y = P x",description:seed.projection.information_loss||"",rule_type:"TRANSFORM",expression:JSON.stringify(seed.projection),inputs:seed.projection.input_order||[],outputs:seed.projection.output_order||[],epistemic_status:"MATHEMATICAL"});
  records.push(rule);
 }
 const validation=D.validateGraph(records);
 return {schema_version:D.VERSION,workspace_id:ws,source_model:seed.model_id||"NETU",records,validation,valid:validation.valid};
}
function importDomainGraph(graph){
 const D=globalThis.SyntaxDomainCore;
 if(!D)throw new Error("SYNTAX_DOMAIN_CORE_REQUIRED");
 const validation=D.validateGraph(graph&&graph.records||[]);
 if(!validation.valid)throw new Error("INVALID_DOMAIN_GRAPH:"+JSON.stringify(validation.errors));
 const corpus=(graph.records||[]).find(r=>r.type==="CORPUS"&&r.attributes&&r.attributes.netu_seed);
 if(!corpus)throw new Error("NETU_SEED_SNAPSHOT_MISSING");
 return clone(corpus.attributes.netu_seed);
}
return {toDomainGraph,importDomainGraph};
});