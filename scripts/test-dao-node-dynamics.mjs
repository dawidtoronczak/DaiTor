import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const source = fs.readFileSync("app/src/main/assets/syntax/dao-node-dynamics.js", "utf8");
const context = {};
vm.createContext(context);
vm.runInContext(source, context);
const E = context.DAONodeDynamics;

assert.ok(E, "Silnik musi udostępniać DAONodeDynamics.");
assert.equal(E.createRing({ count: 12, radius: 1 }).nodes.length, 12);

const base = E.createRing({ count: 12, radius: 1 });
const baseMetrics = E.measureRing(base);
assert.ok(Math.abs(baseMetrics.targetGapDegrees - 30) < 1e-10);
assert.ok(Math.abs(baseMetrics.gapMinDegrees - 30) < 1e-10);
assert.ok(Math.abs(baseMetrics.gapMaxDegrees - 30) < 1e-10);
assert.ok(baseMetrics.centroidOffset < 1e-12);
assert.ok(Math.abs(baseMetrics.gapClosureErrorRadians) < 1e-10);

const moved = E.applyAngularPerturbation(base, { nodeIndex: 0, deltaRadians: 5 * Math.PI / 180 });
assert.equal(moved.nodes.length, 12);
assert.equal(base.nodes[0].theta, 0, "Operacja nie może mutować wejścia.");
assert.ok(Math.abs(moved.nodes[0].theta - 5 * Math.PI / 180) < 1e-12);
const changed = E.measureRing(moved);
assert.ok(Math.abs(changed.gapMinDegrees - 25) < 1e-9);
assert.ok(Math.abs(changed.gapMaxDegrees - 35) < 1e-9);
assert.ok(Math.abs(changed.gapRmsDeviationDegrees - Math.sqrt(50 / 12)) < 1e-9);
assert.ok(Math.abs(changed.gapClosureErrorRadians) < 1e-10);
assert.ok(changed.centroidOffset > 0);
assert.ok(Math.abs(changed.centroidOffset - Math.sin(2.5 * Math.PI / 180) / 6) < 1e-10);
assert.equal(changed.gaps.length, 12);

const experiment = E.runSingleNodeExperiment({ count: 12, radius: 1, nodeIndex: 0, deltaDegrees: 5 });
assert.equal(experiment.experimentId, "DAO-NODE-DYNAMICS-12-ONE-001");
assert.equal(experiment.perturbation.nodeId, "N01");
assert.equal(experiment.interpretation.geometryChanged, true);
assert.equal(experiment.interpretation.angularOrderPreserved, true);
assert.equal(experiment.interpretation.closurePreserved, true);
assert.equal(experiment.interpretation.physicalStabilityEvaluated, false);

assert.throws(() => E.createRing({ count: 2 }), error => error && error.name === "RangeError");
assert.throws(() => E.createRing({ count: 12, radius: 0 }), error => error && error.name === "RangeError");
assert.throws(() => E.applyAngularPerturbation(base, { nodeIndex: 12, deltaRadians: 0.1 }), error => error && error.name === "RangeError");
assert.throws(() => E.applyAngularPerturbation(base, { nodeIndex: 0, deltaRadians: NaN }), error => error && error.name === "TypeError");
assert.throws(() => E.measureRing({ nodes: [] }), error => error && error.name === "TypeError");

console.log("DAO_NODE_DYNAMICS_ENGINE 0.1.0: wszystkie testy poprawne.");
