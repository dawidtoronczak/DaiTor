(function(root){
 "use strict";
 const STATUSES=["PROPOSED","VERIFIED","DEPRECATED","REJECTED"];
 const LOSS=["LOSSLESS","LOSSY","CONTEXT_DEPENDENT","UNKNOWN"];
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 function validateRule(r){
  const errors=[];
  if(!r||typeof r!=="object"||Array.isArray(r))return {valid:false,errors:["RULE_NOT_OBJECT"]};
  for(const k of ["id","version","source_profile","target_profile","mapping","status","lossiness","provenance"])if(!own(r,k))errors.push("MISSING_"+k.toUpperCase());
  if(typeof r.id!=="string"||!r.id.trim())errors.push("INVALID_ID");
  if(typeof r.source_profile!=="string"||!r.source_profile.trim())errors.push("INVALID_SOURCE_PROFILE");
  if(typeof r.target_profile!=="string"||!r.target_profile.trim())errors.push("INVALID_TARGET_PROFILE");
  if(!STATUSES.includes(r.status))errors.push("INVALID_STATUS");
  if(!LOSS.includes(r.lossiness))errors.push("INVALID_LOSSINESS");
  if(!Array.isArray(r.provenance))errors.push("PROVENANCE_NOT_ARRAY");
  if(!r.mapping||typeof r.mapping!=="object"||Array.isArray(r.mapping))errors.push("MAPPING_NOT_OBJECT");
  else for(const [k,v] of Object.entries(r.mapping))if(typeof v!=="string")errors.push("MAPPING_VALUE_NOT_STRING_"+k);
  if(r.status==="VERIFIED"&&(!Array.isArray(r.provenance)||!r.provenance.length))errors.push("VERIFIED_RULE_REQUIRES_PROVENANCE");
  return {valid:errors.length===0,errors};
 }
 function applyRule(input,rule,options={}){
  const checked=validateRule(rule);
  if(!checked.valid)return {status:"REJECTED",errors:checked.errors,input};
  if(rule.status!=="VERIFIED"&&!options.allowProposed)return {status:"BLOCKED",reason:"RULE_NOT_VERIFIED",rule_id:rule.id,input};
  const source=String(input);
  const keys=Object.keys(rule.mapping).sort((a,b)=>b.length-a.length);
  if(!keys.length)return {status:"NO_MAPPING",input:source,output:null,rule_id:rule.id};
  let output="",i=0,unmapped=[];
  while(i<source.length){
   const match=keys.find(k=>source.startsWith(k,i));
   if(!match){const cp=String.fromCodePoint(source.codePointAt(i));unmapped.push({index:i,value:cp});output+=cp;i+=cp.length;continue;}
   output+=rule.mapping[match];i+=match.length;
  }
  return {status:unmapped.length?"PARTIAL":"APPLIED",input:source,output,unmapped,rule_id:rule.id,rule_version:rule.version,source_profile:rule.source_profile,target_profile:rule.target_profile,lossiness:rule.lossiness,provenance:rule.provenance,warning:rule.lossiness==="LOSSY"||rule.lossiness==="CONTEXT_DEPENDENT"?"TRANSFORMATION_MAY_NOT_BE_REVERSIBLE":null};
 }
 function applyPipeline(input,rules,options={}){
  let current=String(input),steps=[];
  for(const rule of rules){
   const result=applyRule(current,rule,options);steps.push(result);
   if(result.status!=="APPLIED"&&result.status!=="PARTIAL")return {status:"STOPPED",input:String(input),output:null,steps};
   current=result.output;
  }
  return {status:steps.some(s=>s.status==="PARTIAL")?"PARTIAL":"APPLIED",input:String(input),output:current,steps};
 }
 function invertRule(rule){
  const checked=validateRule(rule);if(!checked.valid)return {valid:false,errors:checked.errors};
  const inverse={};
  for(const [a,b] of Object.entries(rule.mapping)){
   if(own(inverse,b))return {valid:false,error:"NON_INJECTIVE_MAPPING",collision:b};
   inverse[b]=a;
  }
  return {valid:true,rule:{...rule,id:rule.id+"-INVERSE",source_profile:rule.target_profile,target_profile:rule.source_profile,mapping:inverse,provenance:rule.provenance}};
 }
 root.SyntaxTranslation={version:"0.1.0",statuses:STATUSES,lossiness:LOSS,validateRule,applyRule,applyPipeline,invertRule};
})(typeof globalThis!=="undefined"?globalThis:this);
