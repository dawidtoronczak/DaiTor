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
 
// Geometry invariants: each D4 transform maps the unit-square corners onto
// the same corner set and preserves pairwise Euclidean distances.
const cornerKey=p=>p.map(v=>Object.is(v,-0)?0:v).join(",");
const corners=[[0,0],[1,0],[0,1],[1,1]];
const cornerSet=new Set(corners.map(cornerKey));
for(const symmetry of E.squareSymmetries()){
  const mapped=corners.map(point=>E.applySquareSymmetry(symmetry.id,point));
  assert.equal(new Set(mapped.map(cornerKey)).size,4,`${symmetry.id} must be bijective on square corners`);
  for(const point of mapped)assert.ok(cornerSet.has(cornerKey(point)),`${symmetry.id} must preserve the unit-square corner set`);
  for(let i=0;i<corners.length;i++)for(let j=0;j<corners.length;j++){
    const distance=p=>Math.hypot(p[0],p[1]);
    const before=distance([corners[i][0]-corners[j][0],corners[i][1]-corners[j][1]]);
    const after=distance([mapped[i][0]-mapped[j][0],mapped[i][1]-mapped[j][1]]);
    assert.ok(Math.abs(before-after)<1e-12,`${symmetry.id} must preserve distances`);
  }
}

assert.equal(JSON.stringify(E.multiply2x2([[1,2],[3,4]],[[5,6],[7,8]])),JSON.stringify([[19,22],[43,50]]));
assert.equal(E.determinant2x2([[1,2],[3,4]]),-2);
assert.equal(E.correlationParity(1,1),0);
assert.equal(E.correlationParity(1,0),1);
console.log("SYNTAX Discrete Core: 16 bramek, selektory, 8 symetrii kwadratu i algebra 2x2 — testy poprawne.");
