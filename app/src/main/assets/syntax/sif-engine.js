(function (root) {
  "use strict";
  const ORDER = ["CAPTURED","ANALYZING","FORMALIZED","DESIGNED","GENERATED","EXECUTING","VERIFYING","MANIFESTED"];
  const EXCEPTIONAL = ["BLOCKED","FAILED"];
  const TYPES = new Set(["Boolean","Integer","BigInteger","Rational","Decimal","Complex","String","UnicodeCodePoint","GraphemeCluster","SymbolID","Vector","Matrix","Tensor","Function","Set","Graph","Geometry","Timestamp","Reference","Unknown"]);
  const RELATIONS = new Set(["STR","GEO","MAT","PHY","SEM","HIS","CAU","ANA","TRN"]);
  const EPISTEMIC = new Set(["FACT","MATHEMATICAL_DEFINITION","THEOREM","PROVED_RESULT","COMPUTATIONALLY_VERIFIED","SCIENTIFIC_MODEL","HISTORICAL_DESCRIPTION","TRADITIONAL_CLAIM","HYPOTHESIS","INTERPRETATION","ANALOGY","UNVERIFIED","UNKNOWN"]);
  const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  function issue(code,path,message){return {code,path,message};}
  function validateSifObject(x) {
    const errors=[];
    if(!x || typeof x!=="object" || Array.isArray(x)) return {valid:false,errors:[issue("NOT_OBJECT","$","SIF musi być obiektem.")],warnings:[]};
    const required=["sif_version","id","title","intent","inputs","variables","rules","relations","operations","outputs","tests","status","metadata"];
    for(const k of required) if(!own(x,k)) errors.push(issue("REQUIRED","$."+k,"Brak wymaganego pola."));
    for(const k of ["sif_version","id","title"]) if(own(x,k)&& (typeof x[k]!=="string"||!x[k].trim())) errors.push(issue("STRING","$."+k,"Wartość musi być niepustym tekstem."));
    if(own(x,"intent") && (!x.intent||typeof x.intent.description!=="string"||!x.intent.description.trim())) errors.push(issue("INTENT","$.intent.description","Zachowaj pierwotny opis idei."));
    for(const k of ["inputs","variables","rules","relations","operations","outputs","tests"]) if(own(x,k)&&!Array.isArray(x[k])) errors.push(issue("ARRAY","$."+k,"Pole musi być tablicą."));
    for(const k of ["inputs","variables"]) if(Array.isArray(x[k])) x[k].forEach((v,i)=>{
      if(!v||typeof v!=="object") {errors.push(issue("DECLARATION","$."+k+"["+i+"]","Deklaracja musi być obiektem."));return;}
      if(!v.id||!v.type) errors.push(issue("DECLARATION_FIELDS","$."+k+"["+i+"]","Deklaracja wymaga id i type."));
      else if(!TYPES.has(v.type)) errors.push(issue("UNKNOWN_TYPE","$."+k+"["+i+"].type","Typ spoza rejestru SIF."));
      if(v.type==="Unknown" && !v.unknown_reason) errors.push(issue("UNKNOWN_REASON","$."+k+"["+i+"].unknown_reason","Typ Unknown wymaga uzasadnienia."));
    });
    if(Array.isArray(x.relations)) x.relations.forEach((r,i)=>{
      if(!r||!RELATIONS.has(r.type)) errors.push(issue("RELATION_TYPE","$.relations["+i+"].type","Nieznany typ relacji."));
      if(r && !EPISTEMIC.has(r.epistemic_status)) errors.push(issue("EPISTEMIC_STATUS","$.relations["+i+"].epistemic_status","Relacja wymaga jawnego statusu poznawczego."));
    });
    if(Array.isArray(x.operations)) x.operations.forEach((op,i)=>{
      if(!op||!op.id||!op.operator||!Array.isArray(op.input_refs)) errors.push(issue("OPERATION","$.operations["+i+"]","Operacja wymaga id, operator i input_refs."));
    });
    if(x.status==="MANIFESTED") {
      const tests=Array.isArray(x.tests)?x.tests:[];
      if(!tests.length || tests.some(t=>!t||t.required!==false && t.status!=="PASS")) errors.push(issue("NOT_VALIDATED","$.status","MANIFESTED wymaga zaliczonych wszystkich wymaganych testów."));
      if(!x.metadata || !Array.isArray(x.metadata.provenance) || !x.metadata.provenance.length) errors.push(issue("NO_PROVENANCE","$.metadata.provenance","MANIFESTED wymaga pochodzenia."));
    }
    return {valid:errors.length===0,errors,warnings:[]};
  }
  function transitionSif(current,next,record) {
    if(!current||!ORDER.includes(current)&&!EXCEPTIONAL.includes(current)) return {ok:false,error:"UNKNOWN_CURRENT_STATUS"};
    if(!ORDER.includes(next)&&!EXCEPTIONAL.includes(next)) return {ok:false,error:"UNKNOWN_NEXT_STATUS"};
    if(next==="MANIFESTED") {
      const v=validateSifObject(record);
      if(!v.valid) return {ok:false,error:"VALIDATION_REQUIRED",validation:v};
    }
    if(EXCEPTIONAL.includes(current)) {
      if(next!=="ANALYZING" && next!=="FAILED" && next!=="BLOCKED") return {ok:false,error:"RECOVERY_MUST_RETURN_TO_ANALYZING"};
      return {ok:true,from:current,to:next};
    }
    const a=ORDER.indexOf(current), b=ORDER.indexOf(next);
    if(next==="BLOCKED"||next==="FAILED") return {ok:true,from:current,to:next};
    if(b!==a+1) return {ok:false,error:"INVALID_TRANSITION"};
    return {ok:true,from:current,to:next};
  }
  function isUnicodeScalar(n){return Number.isInteger(n)&&n>=0&&n<=0x10FFFF&&!(n>=0xD800&&n<=0xDFFF);}
  function validateS6Code(x){
    if(!x||typeof x.profile_id!=="string"||!x.profile_id) return {valid:false,error:"PROFILE_REQUIRED"};
    if(!Number.isInteger(x.value)||x.value<0||x.value>63) return {valid:false,error:"VALUE_OUT_OF_RANGE"};
    if(!["DEFINED","UNASSIGNED","RESERVED","UNKNOWN"].includes(x.mapping_status)) return {valid:false,error:"INVALID_MAPPING_STATUS"};
    if(x.mapping_status==="DEFINED"&&!x.symbol_id) return {valid:false,error:"SYMBOL_REQUIRED"};
    return {valid:true};
  }
  function transformationResult(output,metadata,validation,provenance,errors){
    return {output:output===undefined?null:output,metadata:metadata||{},validation:validation||{status:"NOT_RUN"},provenance:provenance||[],errors:errors||[]};
  }
  root.SyntaxSIF={version:"0.1.0",validateSifObject,transitionSif,isUnicodeScalar,validateS6Code,transformationResult};
})(typeof globalThis!=="undefined"?globalThis:this);
