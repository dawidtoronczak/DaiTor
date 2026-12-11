(function(root){
 "use strict";
 const TYPES=["UNICODE_SCALAR","GRAPHEME","GLYPH","SCRIPT","TRANSLITERATION","PHONETIC","NUMERIC_ASSIGNMENT","BRAILLE","MORSE","ENCODING"];
 const STATUSES=["FACT","HISTORICAL_DESCRIPTION","TRADITIONAL_CLAIM","HYPOTHESIS","INTERPRETATION","ANALOGY","UNVERIFIED","UNKNOWN"];
 const isScalar=n=>Number.isInteger(n)&&n>=0&&n<=0x10FFFF&&!(n>=0xD800&&n<=0xDFFF);
 function scalars(text){return Array.from(String(text??""),ch=>ch.codePointAt(0));}
 function hex(n){return "U+"+n.toString(16).toUpperCase().padStart(n<=0xFFFF?4:5,"0");}
 function describeText(text){
  const value=String(text??"");
  const cps=scalars(value);
  let graphemes;
  if(typeof Intl!=="undefined"&&Intl.Segmenter){
   graphemes=Array.from(new Intl.Segmenter(undefined,{granularity:"grapheme"}).segment(value),x=>x.segment);
  }else graphemes=Array.from(value);
  const utf8=typeof TextEncoder!=="undefined"?Array.from(new TextEncoder().encode(value)):null;
  const utf16=[];
  for(let i=0;i<value.length;i++)utf16.push(value.charCodeAt(i));
  const utf32=cps.slice();
  return {text:value,code_points:cps.map((n)=>({value:n,hex:hex(n),valid:isScalar(n)})),graphemes,encodings:{utf8_bytes:utf8,utf16_code_units:utf16,utf32_code_points:utf32}};
 }
 function validateRecord(r){
  const errors=[];
  if(!r||typeof r!=="object"||Array.isArray(r))return {valid:false,errors:["RECORD_NOT_OBJECT"]};
  if(typeof r.id!=="string"||!r.id.trim())errors.push("ID_REQUIRED");
  if(!TYPES.includes(r.representation_type))errors.push("INVALID_REPRESENTATION_TYPE");
  if(!r.canonical_identity||typeof r.canonical_identity!=="object")errors.push("CANONICAL_IDENTITY_REQUIRED");
  if(!r.version)errors.push("VERSION_REQUIRED");
  if(!STATUSES.includes(r.status))errors.push("INVALID_EPISTEMIC_STATUS");
  if(!Array.isArray(r.provenance))errors.push("PROVENANCE_MUST_BE_ARRAY");
  if(r.unicode_scalars!==undefined&&r.unicode_scalars!==null){
   if(!Array.isArray(r.unicode_scalars)||r.unicode_scalars.some(n=>!isScalar(n)))errors.push("INVALID_UNICODE_SCALAR");
  }
  if(r.numeric_assignments!==undefined){
   if(!Array.isArray(r.numeric_assignments))errors.push("NUMERIC_ASSIGNMENTS_MUST_BE_ARRAY");
   else r.numeric_assignments.forEach((a,i)=>{
    if(!a.system_id||!a.tradition_id||!a.rule_set_id||!a.source_id)errors.push("NUMERIC_ASSIGNMENT_PROVENANCE_REQUIRED_"+i);
    if(!Number.isFinite(a.value))errors.push("NUMERIC_ASSIGNMENT_VALUE_INVALID_"+i);
   });
  }
  return {valid:errors.length===0,errors};
 }
 function createTextRecord(input){
  const d=describeText(input.display_form);
  return {id:input.id,representation_type:"GRAPHEME",canonical_identity:{kind:"unicode_text_sequence",code_points:d.code_points.map(x=>x.value)},script_id:input.script_id||"UNKNOWN",language_ids:input.language_id?[input.language_id]:[],display_form:d.text,unicode_scalars:d.code_points.map(x=>x.value),grapheme_cluster:d.graphemes.length===1?d.graphemes[0]:null,transliterations:input.transliteration?[{scheme:input.transliteration_scheme||"UNSPECIFIED",value:input.transliteration,direction:"FROM_SOURCE",status:"UNVERIFIED",provenance:[]}]:[],phonetics:input.ipa?[{notation:"IPA",value:input.ipa,language:input.language_id||"UNKNOWN",dialect:null,status:"UNVERIFIED",source:null}]:[],numeric_assignments:[],transcriptions:[],encodings:d.encodings,variant_of:null,historical_period:null,provenance:input.provenance||[],status:input.status||"UNVERIFIED",version:"0.1.0",notes:input.notes||""};
 }
 function compareCodePointSequences(a,b){const x=scalars(a),y=scalars(b);return {equal:x.length===y.length&&x.every((v,i)=>v===y[i]),left:x,right:y};}
 root.SyntaxRepresentation={version:"0.1.0",types:TYPES,statuses:STATUSES,isUnicodeScalar:isScalar,describeText,validateRecord,createTextRecord,compareCodePointSequences};
})(typeof globalThis!=="undefined"?globalThis:this);
