import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
const source=fs.readFileSync("app/src/main/assets/syntax/discrete-core.js","utf8");
const context={};vm.createContext(context);vm.runInContext(source,context);
const E=context.SyntaxDiscreteCore;
assert.equal(E.GATE_NAMES.length,16);
assert.equal(JSON.stringify(E.decodePair(E.encodePair(1,0))),JSON.stringify([1,0]));
assert.equal(E.evaluateGate("AND",1,1),1);
assert.equal(E.evaluateGate("AND",1,0),0);
assert.equal(E.evaluateGate("XOR",1,0),1);
assert.equal(E.evaluateGate("XNOR",1,1),1);
assert.equal(E.evaluateGate("NAND",1,1),0);
for(const name of E.GATE_NAMES)assert.equal(E.truthTable(name).length,4);
assert.equal(E.selectBinary(0,"AND","OR"),"AND");
assert.equal(E.selectBinary(1,"AND","OR"),"OR");
assert.equal(E.selectBalancedTernary(-1,"A","B","C"),"A");
assert.equal(E.selectBalancedTernary(0,"A","B","C"),"B");
assert.equal(E.selectBalancedTernary(1,"A","B","C"),"C");
assert.equal(JSON.stringify(E.applySquareSymmetry("R90",[0,0])),JSON.stringify([1,0]));
assert.equal(JSON.stringify(E.applySquareSymmetry("R90",[1,0])),JSON.stringify([1,1]));
assert.equal(E.squareSymmetries().length,8);
assert.ok(E.squareSymmetries().every(s=>Math.abs(s.determinant)===1));
assert.equal(JSON.stringify(E.multiply2x2([[1,2],[3,4]],[[5,6],[7,8]])),JSON.stringify([[19,22],[43,50]]));
assert.equal(E.determinant2x2([[1,2],[3,4]]),-2);
assert.equal(E.correlationParity(1,1),0);
assert.equal(E.correlationParity(1,0),1);

const isVmTypeError=error=>error?.name==="TypeError";
const isVmRangeError=error=>error?.name==="RangeError";
assert.deepEqual(Array.from(E.encodeBalancedTernary(0)),[0]);
assert.deepEqual(Array.from(E.encodeBalancedTernary(1)),[1]);
assert.deepEqual(Array.from(E.encodeBalancedTernary(2)),[1,-1]);
assert.deepEqual(Array.from(E.encodeBalancedTernary(3)),[1,0]);
assert.deepEqual(Array.from(E.encodeBalancedTernary(-2)),[-1,1]);
assert.deepEqual(Array.from(E.encodeBalancedTernary(-4)),[-1,1,-1]);
for(let n=-1000;n<=1000;n++)assert.equal(E.decodeBalancedTernary(E.encodeBalancedTernary(n)),n);
for(const n of [Number.MIN_SAFE_INTEGER,-999999,999999,Number.MAX_SAFE_INTEGER]){
  assert.equal(E.decodeBalancedTernary(E.encodeBalancedTernary(n)),n);
}
assert.equal(E.decodeBalancedTernary([-1,0,1]),-8);
assert.throws(()=>E.encodeBalancedTernary(1.5),isVmTypeError);
assert.throws(()=>E.encodeBalancedTernary(Number.MAX_SAFE_INTEGER+1),isVmTypeError);
assert.throws(()=>E.decodeBalancedTernary([]),isVmTypeError);
assert.throws(()=>E.decodeBalancedTernary([1,2,-1]),isVmTypeError);
assert.throws(()=>E.decodeBalancedTernary([1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),isVmRangeError);

console.log("SYNTAX Discrete Core: bramki, selektory, symetrie, algebra 2x2 oraz kodek ternarny — testy poprawne.");
