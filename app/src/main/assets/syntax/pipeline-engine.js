/* SYNTAX Pipeline Engine 0.1.0 — phrase -> typed captures -> operator -> SIF result. */
(function(root){
 "use strict";
 function normalize(s){return String(s).normalize("NFC").toLocaleLowerCase("pl-PL").trim();}
 function tokenize(s){return normalize(s).match(/[\p{L}\p{M}\p{N}]+|[^\s]/gu)||[];}
 function compile(rules){
  if(!Array.isArray(rules))throw new TypeError("Reguły muszą być tablicą.");
  const ids=new Set();
  return rules.map(r=>{
   if(!r||!r.id||ids.has(r.id)||!Array.isArray(r.pattern)||!r.operator_id||!Number.isFinite(r.priority)||!r.epistemic_status||!r.provenance)throw new TypeError("Nieprawidłowa lub powtórzona reguła.");
   ids.add(r.id);
   return Object.freeze({...r,pattern:r.pattern.map(normalize)});
  }).sort((a,b)=>b.priority-a.priority||a.id.localeCompare(b.id));
 }
 function capture(pattern,tokens){
  if(pattern.length!==tokens.length)return null;
  const args=[];
  for(let i=0;i<pattern.length;i++){
   const p=pattern[i],t=tokens[i];
   if(p===":integer"){if(!/^[+-]?\d+$/.test(t))return null;const n=Number(t);if(!Number.isSafeInteger(n))return null;args.push(n);}
   else if(p===":number"){if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t))return null;const n=Number(t);if(!Number.isFinite(n))return null;args.push(n);}
   else if(p===":boolean"){if(t==="prawda"||t==="true")args.push(true);else if(t==="fałsz"||t==="falsz"||t==="false")args.push(false);else return null;}
   else if(p===t){} else return null;
  }
  return args;
 }
 function evaluate(text,rules,operatorRegistry,operatorEngine,sif){
  const tokens=tokenize(text),matches=[];
  for(const rule of rules){const args=capture(rule.pattern,tokens);if(args!==null)matches.push({rule,args});}
  if(!matches.length)return {status:"UNKNOWN",tokens,reason:"Brak jawnej reguły dla tego ciągu."};
  const best=matches.filter(m=>m.rule.priority===matches[0].rule.priority);
  if(best.length!==1)return {status:"AMBIGUOUS",tokens,rule_ids:best.map(m=>m.rule.id)};
  const {rule,args}=best[0];
  const operation=operatorEngine.execute(operatorRegistry,rule.operator_id,args);
  const passed=operation.status==="EXECUTED";
  const provenance=[{kind:"SEMANTIC_RULE",id:rule.id,epistemic_status:rule.epistemic_status,source:rule.provenance},{kind:"OPERATOR",id:rule.operator_id,version:operation.definition_version||"0.1.0"}];
  const envelope=sif.transformationResult(passed?operation.value:null,{rule_id:rule.id,operator_id:rule.operator_id,input_tokens:tokens,output_type:operation.output_type||null},{status:passed?"PASS":"FAIL",operator_status:operation.status},provenance,passed?[]:[operation]);
  return {status:passed?"EXECUTED":"BLOCKED",tokens,rule_id:rule.id,operator_id:rule.operator_id,arguments:args,operation,envelope};
 }
 root.SyntaxPipelineEngine=Object.freeze({tokenize,compile,evaluate});
})(typeof globalThis!=="undefined"?globalThis:this);
