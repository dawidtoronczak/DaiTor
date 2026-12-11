/* SYNTAX Semantic Function Engine 0.1.0
 * Deterministic rule dispatch over normalized token sequences.
 * No inferred meanings: every interpretation must come from an explicit rule.
 */
(function(root){
  "use strict";
  function normalizeToken(value){
    if(typeof value!=="string") throw new TypeError("Token musi być tekstem.");
    return value.normalize("NFC").toLocaleLowerCase("pl-PL").trim();
  }
  function tokenize(text){
    if(typeof text!=="string") throw new TypeError("Wejście musi być tekstem.");
    const normalized=text.normalize("NFC").toLocaleLowerCase("pl-PL");
    return normalized.match(/[\p{L}\p{M}\p{N}]+|[^\s]/gu)||[];
  }
  function validateRule(rule){
    if(!rule||typeof rule!=="object") return {valid:false,error:"Reguła musi być obiektem."};
    if(typeof rule.id!=="string"||!rule.id.trim()) return {valid:false,error:"Brak id reguły."};
    if(!Array.isArray(rule.pattern)||rule.pattern.length===0||!rule.pattern.every(x=>typeof x==="string"&&x.length)) return {valid:false,error:"Wzorzec musi zawierać tokeny."};
    if(typeof rule.function_id!=="string"||!rule.function_id.trim()) return {valid:false,error:"Brak function_id."};
    if(!Number.isFinite(rule.priority)) return {valid:false,error:"Priorytet musi być liczbą."};
    return {valid:true};
  }
  function compile(rules){
    if(!Array.isArray(rules)) throw new TypeError("Rejestr reguł musi być tablicą.");
    const ids=new Set();
    const compiled=rules.map(rule=>{
      const check=validateRule(rule);
      if(!check.valid) throw new TypeError(rule&&rule.id?rule.id+": "+check.error:check.error);
      if(ids.has(rule.id)) throw new Error("Powtórzone id reguły: "+rule.id);
      ids.add(rule.id);
      return Object.freeze({...rule,pattern:rule.pattern.map(normalizeToken)});
    });
    return compiled.sort((a,b)=>b.priority-a.priority||a.id.localeCompare(b.id));
  }
  function evaluate(input,rules){
    const tokens=Array.isArray(input)?input.map(normalizeToken):tokenize(input);
    const matches=rules.filter(rule=>rule.pattern.length===tokens.length&&rule.pattern.every((t,i)=>t===tokens[i]));
    if(!matches.length) return {status:"UNKNOWN",tokens,function_id:null,rule_ids:[],reason:"Brak jawnej reguły dla całego ciągu."};
    const top=matches.filter(r=>r.priority===matches[0].priority);
    if(top.length>1) return {status:"AMBIGUOUS",tokens,function_id:null,rule_ids:top.map(r=>r.id),reason:"Kilka reguł o równym najwyższym priorytecie."};
    const selected=top[0];
    return {status:"MATCHED",tokens,function_id:selected.function_id,rule_ids:[selected.id],result:selected.result??null,epistemic_status:selected.epistemic_status||"HYPOTHESIS"};
  }
  function dispatch(input,rules,functions){
    const decision=evaluate(input,rules);
    if(decision.status!=="MATCHED") return decision;
    if(!functions||typeof functions[decision.function_id]!=="function")
      return {...decision,status:"UNRESOLVED_FUNCTION",reason:"Reguła wskazuje funkcję, której nie ma w rejestrze."};
    return {...decision,status:"EXECUTED",value:functions[decision.function_id](decision.tokens,decision)};
  }
  function applyZeroPolicy(policy){
    if(!policy||typeof policy!=="object") return {value:0,meaning:"EXPLICIT_ZERO",hidden_operation:null};
    const operation=policy.hidden_operation||null;
    if(operation!==null&&operation!=="IDENTITY") throw new Error("Nieobsługiwana operacja ukryta.");
    return {value:0,meaning:"EXPLICIT_ZERO",hidden_operation:operation,applied:operation==="IDENTITY"};
  }
  root.SyntaxSemanticEngine=Object.freeze({normalizeToken,tokenize,validateRule,compile,evaluate,dispatch,applyZeroPolicy});
})(typeof globalThis!=="undefined"?globalThis:this);
