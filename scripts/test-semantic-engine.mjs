import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
const context={}; vm.createContext(context);
vm.runInContext(fs.readFileSync("app/src/main/assets/syntax/semantic-engine.js","utf8"),context);
const E=context.SyntaxSemanticEngine;
const rules=E.compile([
 {id:"r1",pattern:["świat","jest","modelem"],function_id:"model",priority:10,epistemic_status:"HYPOTHESIS"},
 {id:"r2",pattern:["świat"],function_id:"world",priority:1}
]);
assert.equal(E.evaluate("ŚWIAT jest modelem",rules).function_id,"model");
assert.equal(E.evaluate("nieznany ciąg",rules).status,"UNKNOWN");
assert.equal(E.evaluate("świat",rules).function_id,"world");
const dispatched=E.dispatch("świat",rules,{world:tokens=>tokens.join("_")});
assert.equal(dispatched.status,"EXECUTED");
assert.equal(dispatched.value,"świat");
const ambiguous=E.compile([
 {id:"a",pattern:["x"],function_id:"a",priority:2},
 {id:"b",pattern:["x"],function_id:"b",priority:2}
]);
assert.equal(E.evaluate("x",ambiguous).status,"AMBIGUOUS");
assert.equal(E.applyZeroPolicy().hidden_operation,null);
assert.equal(E.applyZeroPolicy({hidden_operation:"IDENTITY"}).applied,true);
assert.throws(()=>E.applyZeroPolicy({hidden_operation:"NEGATION"}));
console.log("SYNTAX Semantic Engine: tokenizacja, jawne reguły, selekcja funkcji, niejednoznaczność i polityka zera — testy poprawne.");
