import fs from "node:fs";import vm from "node:vm";import assert from "node:assert/strict";
const c={};vm.createContext(c);
for(const p of ["operator-engine.js","sif-engine.js","pipeline-engine.js"])vm.runInContext(fs.readFileSync("app/src/main/assets/syntax/"+p,"utf8"),c);
const O=c.SyntaxOperatorEngine,S=c.SyntaxSIF,P=c.SyntaxPipelineEngine;
const registryData=JSON.parse(fs.readFileSync("app/src/main/assets/syntax/operator-registry.json","utf8"));
const registry=O.createRegistry(registryData.operators);
const rules=P.compile([
{id:"add",pattern:["dodaj",":INTEGER",":INTEGER"],operator_id:"arith.add.integer",priority:10,epistemic_status:"MATHEMATICAL_DEFINITION",provenance:{source:"SYNTAX-DEMO-RULES"}},
{id:"xor",pattern:["xor",":BOOLEAN",":BOOLEAN"],operator_id:"logic.xor",priority:10,epistemic_status:"MATHEMATICAL_DEFINITION",provenance:{source:"SYNTAX-DEMO-RULES"}}
]);
const add=P.evaluate("DODAJ 7 5",rules,registry,O,S);
assert.equal(add.status,"EXECUTED");assert.equal(add.envelope.output,12);assert.equal(add.envelope.validation.status,"PASS");
const xor=P.evaluate("xor prawda fałsz",rules,registry,O,S);
assert.equal(xor.envelope.output,true);
assert.equal(P.evaluate("nieznane słowa",rules,registry,O,S).status,"UNKNOWN");
assert.equal(P.evaluate("dodaj siedem pięć",rules,registry,O,S).status,"UNKNOWN");
const ambiguous=P.compile([
{id:"a",pattern:["x"],operator_id:"logic.not",priority:1,epistemic_status:"HYPOTHESIS",provenance:{source:"test"}},
{id:"b",pattern:["x"],operator_id:"logic.not",priority:1,epistemic_status:"HYPOTHESIS",provenance:{source:"test"}}
]);
assert.equal(P.evaluate("x",ambiguous,registry,O,S).status,"AMBIGUOUS");
console.log("SYNTAX Pipeline Engine: fraza → reguła → typowane argumenty → operator → wynik SIF — testy poprawne.");
