/* SYNTAX Universal Contract Validator 0.1.0 */
(function(root){
 "use strict";
 const E={"SyntaxObject":{"required":["id","object_type","title","version","status","created_at","updated_at","provenance"],"fields":{"id":"string; stabilny identyfikator","object_type":"string; typ obiektu","title":"string","description":"string|null","version":"string; wersja semantyczna","status":"jeden ze statusów epistemicznych lub cyklu życia","attributes":"object","relations":"array odniesień do obiektów","catalogue_placements":"array","corpus_assignments":"array","provenance":"niepusta tablica ProvenanceRef","created_at":"ISO-8601","updated_at":"ISO-8601","supersedes":"string|null"}},"ProvenanceRef":{"required":["source_id","source_type","claim_scope"],"fields":{"source_id":"string","source_type":"project_conversation|book|paper|standard|dataset|web|SYNTAX_FORMAL_DEFINITION|SYNTAX_EXECUTION","locator":"string|null","claim_scope":"string","retrieved_at":"ISO-8601|null"}},"OperationRequest":{"required":["id","operator_id","operator_version","arguments","requested_at","provenance"],"fields":{"id":"string","operator_id":"string","operator_version":"string","arguments":"array typowanych wartości","parameters":"object","context":"object","requested_at":"ISO-8601","provenance":"ProvenanceRef[]"}},"OperationResult":{"required":["id","request_id","status","output","validation","provenance","completed_at"],"fields":{"id":"string","request_id":"string","status":"EXECUTED|BLOCKED|FAILED","output":"TypedValue|null","validation":"ValidationReport","provenance":"ProvenanceRef[]","errors":"array","completed_at":"ISO-8601"}},"TypedValue":{"required":["type","value"],"fields":{"type":"typ jawny","value":"wartość zgodna z typem","unit":"string|null","domain":"string|null","epistemic_status":"controlled status"}},"ValidationReport":{"required":["status","checks"],"fields":{"status":"PASS|FAIL|NOT_RUN","checks":"array kontroli z id, status i opisem","validated_at":"ISO-8601|null"}}};
 const STATUSES=new Set(["FACT","MATHEMATICAL_DEFINITION","THEOREM","PROVED_RESULT","COMPUTATIONALLY_VERIFIED","SCIENTIFIC_MODEL","HISTORICAL_DESCRIPTION","TRADITIONAL_CLAIM","HYPOTHESIS","INTERPRETATION","ANALOGY","UNVERIFIED","UNKNOWN"]);
 const LIFECYCLE=new Set(["CAPTURED","ANALYZING","FORMALIZED","DESIGNED","GENERATED","EXECUTING","VERIFYING","MANIFESTED","BLOCKED","FAILED"]);
 const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 function object(v){return v!==null&&typeof v==="object"&&!Array.isArray(v);}
 function required(o,keys){return keys.filter(k=>!has(o,k));}
 function validateProvenance(p){
  if(!Array.isArray(p)||p.length===0)return {valid:false,errors:["provenance musi być niepustą tablicą."]};
  const errors=[];
  p.forEach((x,i)=>{if(!object(x))errors.push("provenance["+i+"] musi być obiektem.");else for(const k of E.ProvenanceRef.required)if(typeof x[k]!=="string"||!x[k].trim())errors.push("provenance["+i+"]."+k+" jest wymagane.");});
  return {valid:errors.length===0,errors};
 }
 function validateObject(o){
  if(!object(o))return {valid:false,errors:["Obiekt musi być strukturą JSON."]};
  const errors=required(o,E.SyntaxObject.required);
  if(typeof o.id!=="string"||!o.id.trim())errors.push("id musi być niepustym ciągiem.");
  if(typeof o.object_type!=="string"||!o.object_type.trim())errors.push("object_type musi być niepustym ciągiem.");
  if(typeof o.title!=="string"||!o.title.trim())errors.push("title musi być niepustym ciągiem.");
  if(typeof o.version!=="string"||!/^\\d+\\.\\d+\\.\\d+$/.test(o.version))errors.push("version musi mieć format semver.");
  if(typeof o.status!=="string"||(!STATUSES.has(o.status)&&!LIFECYCLE.has(o.status)))errors.push("status spoza kontrolowanego słownika.");
  if(!object(o.attributes))errors.push("attributes musi być obiektem.");
  for(const k of ["relations","catalogue_placements","corpus_assignments"])if(!Array.isArray(o[k]))errors.push(k+" musi być tablicą.");
  const p=validateProvenance(o.provenance);errors.push(...p.errors);
  for(const k of ["created_at","updated_at"])if(typeof o[k]!=="string"||Number.isNaN(Date.parse(o[k])))errors.push(k+" musi być datą ISO-8601.");
  return {valid:errors.length===0,errors};
 }
 function validateRequest(r){
  if(!object(r))return {valid:false,errors:["Żądanie musi być obiektem."]};
  const errors=required(r,E.OperationRequest.required);
  for(const k of ["id","operator_id","operator_version"])if(typeof r[k]!=="string"||!r[k].trim())errors.push(k+" jest wymagane.");
  if(!Array.isArray(r.arguments))errors.push("arguments musi być tablicą.");
  if(!object(r.parameters||{}))errors.push("parameters musi być obiektem.");
  if(typeof r.requested_at!=="string"||Number.isNaN(Date.parse(r.requested_at)))errors.push("requested_at musi być datą ISO-8601.");
  errors.push(...validateProvenance(r.provenance).errors);
  return {valid:errors.length===0,errors};
 }
 function validateResult(r){
  if(!object(r))return {valid:false,errors:["Wynik musi być obiektem."]};
  const errors=required(r,E.OperationResult.required);
  if(!["EXECUTED","BLOCKED","FAILED"].includes(r.status))errors.push("Nieprawidłowy status wyniku.");
  if(!object(r.validation)||!["PASS","FAIL","NOT_RUN"].includes(r.validation.status)||!Array.isArray(r.validation.checks))errors.push("Nieprawidłowy raport walidacji.");
  if(r.status==="EXECUTED"&&r.validation&&r.validation.status!=="PASS")errors.push("EXECUTED wymaga walidacji PASS.");
  if(r.status!=="EXECUTED"&&r.output!==null&&r.output!==undefined)errors.push("Wynik BLOCKED/FAILED nie może publikować output.");
  if(!Array.isArray(r.provenance)||r.provenance.length===0)errors.push("Wynik wymaga pochodzenia.");
  if(!Array.isArray(r.errors))errors.push("errors musi być tablicą.");
  if(typeof r.completed_at!=="string"||Number.isNaN(Date.parse(r.completed_at)))errors.push("completed_at musi być datą ISO-8601.");
  return {valid:errors.length===0,errors};
 }
 root.SyntaxUniversalContract=Object.freeze({validateProvenance,validateObject,validateRequest,validateResult,epistemicStatuses:Object.freeze([...STATUSES]),lifecycle:Object.freeze([...LIFECYCLE])});
})(typeof globalThis!=="undefined"?globalThis:this);
