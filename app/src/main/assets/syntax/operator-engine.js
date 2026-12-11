/* SYNTAX Operator Engine 0.1.0 — typed, explicit operator dispatch. */
(function(root){
 "use strict";
 const TYPES=new Set(["BOOLEAN","INTEGER","NUMBER","STRING","VECTOR2","MATRIX2X2"]);
 const OPS={
  "logic.not":{arity:1,inputs:["BOOLEAN"],output:"BOOLEAN",run:a=>!a[0]},
  "logic.and":{arity:2,inputs:["BOOLEAN","BOOLEAN"],output:"BOOLEAN",run:a=>a[0]&&a[1]},
  "logic.or":{arity:2,inputs:["BOOLEAN","BOOLEAN"],output:"BOOLEAN",run:a=>a[0]||a[1]},
  "logic.xor":{arity:2,inputs:["BOOLEAN","BOOLEAN"],output:"BOOLEAN",run:a=>a[0]!==a[1]},
  "arith.add.integer":{arity:2,inputs:["INTEGER","INTEGER"],output:"INTEGER",run:a=>a[0]+a[1]},
  "arith.subtract.integer":{arity:2,inputs:["INTEGER","INTEGER"],output:"INTEGER",run:a=>a[0]-a[1]},
  "arith.multiply.integer":{arity:2,inputs:["INTEGER","INTEGER"],output:"INTEGER",run:a=>a[0]*a[1]},
  "arith.divide.number":{arity:2,inputs:["NUMBER","NUMBER"],output:"NUMBER",run:a=>{if(a[1]===0)throw new RangeError("Dzielenie przez zero.");return a[0]/a[1];}},
  "arith.negate.number":{arity:1,inputs:["NUMBER"],output:"NUMBER",run:a=>-a[0]},
  "matrix.determinant.2x2":{arity:1,inputs:["MATRIX2X2"],output:"NUMBER",run:a=>a[0][0][0]*a[0][1][1]-a[0][0][1]*a[0][1][0]}
 };
 function typeOf(v){
  if(typeof v==="boolean")return "BOOLEAN";
  if(typeof v==="string")return "STRING";
  if(typeof v==="number")return Number.isInteger(v)?"INTEGER":"NUMBER";
  if(Array.isArray(v)&&v.length===2&&v.every(Number.isFinite))return "VECTOR2";
  if(Array.isArray(v)&&v.length===2&&v.every(r=>Array.isArray(r)&&r.length===2&&r.every(Number.isFinite)))return "MATRIX2X2";
  return "UNKNOWN";
 }
 function validateDefinition(d){
  if(!d||typeof d!=="object")return {valid:false,error:"Definicja musi być obiektem."};
  for(const k of ["operator_id","version","symbol","arity","input_types","output_type","domain","semantics","epistemic_status","provenance"])
   if(d[k]===undefined||d[k]===null||d[k]==="")return {valid:false,error:"Brak pola "+k};
  if(!Number.isInteger(d.arity)||d.arity<1||!Array.isArray(d.input_types)||d.input_types.length!==d.arity)return {valid:false,error:"Niezgodna arność i typy wejściowe."};
  if(!d.input_types.every(t=>TYPES.has(t))||!TYPES.has(d.output_type))return {valid:false,error:"Nieznany typ."};
  if(!Array.isArray(d.test_vectors))return {valid:false,error:"Brak wektorów testowych."};
  return {valid:true};
 }
 function createRegistry(definitions){
  if(!Array.isArray(definitions))throw new TypeError("Rejestr musi być tablicą.");
  const map=new Map();
  for(const d of definitions){const v=validateDefinition(d);if(!v.valid)throw new TypeError(d.operator_id+": "+v.error);if(map.has(d.operator_id))throw new Error("Powtórzony operator: "+d.operator_id);map.set(d.operator_id,Object.freeze({...d,input_types:[...d.input_types]}));}
  return Object.freeze({get:id=>map.get(id)||null,list:()=>[...map.values()]});
 }
 function execute(registry,id,args){
  const d=registry.get(id),impl=OPS[id];
  if(!d)return {status:"UNKNOWN_OPERATOR",operator_id:id};
  if(!impl)return {status:"NO_EXECUTOR",operator_id:id,definition:d};
  if(!Array.isArray(args)||args.length!==d.arity)return {status:"ARITY_ERROR",expected:d.arity};
  const actual=args.map(typeOf);
  if(actual.some((t,i)=>!(t===d.input_types[i]||(d.input_types[i]==="NUMBER"&&t==="INTEGER"))))
   return {status:"TYPE_ERROR",expected:d.input_types,actual};
  try{return {status:"EXECUTED",operator_id:id,output_type:d.output_type,value:impl.run(args),epistemic_status:d.epistemic_status,provenance:d.provenance};}
  catch(e){return {status:"EXECUTION_ERROR",message:e.message};}
 }
 root.SyntaxOperatorEngine=Object.freeze({TYPES,validateDefinition,createRegistry,execute,typeOf});
})(typeof globalThis!=="undefined"?globalThis:this);
