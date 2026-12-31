/* DAO_NODE_DYNAMICS_ENGINE 0.1.0
 * Abstract geometry only: no masses, forces, restoring law or physical stability claim.
 */
(function (root) {
  "use strict";

  const TAU = 2 * Math.PI;
  const DEG = Math.PI / 180;
  const EPSILON = 1e-12;

  function assertFinite(value, name) {
    if (!Number.isFinite(value)) throw new TypeError(name + " musi być liczbą skończoną.");
  }

  function normalizeAngle(angle) {
    assertFinite(angle, "angle");
    const value = ((angle % TAU) + TAU) % TAU;
    return value >= TAU - EPSILON ? 0 : value;
  }

  function createRing(options) {
    const o = options || {};
    const count = o.count === undefined ? 12 : o.count;
    const radius = o.radius === undefined ? 1 : o.radius;
    const phase = o.phase === undefined ? 0 : o.phase;
    if (!Number.isInteger(count) || count < 3 || count > 10000) {
      throw new RangeError("Liczba węzłów musi być całkowita i należeć do zakresu 3–10000.");
    }
    assertFinite(radius, "radius");
    assertFinite(phase, "phase");
    if (radius <= 0) throw new RangeError("Promień musi być dodatni.");
    return {
      model: "ABSTRACT_GEOMETRY",
      count: count,
      radius: radius,
      nodes: Array.from({ length: count }, function (_, index) {
        const angle = normalizeAngle(phase + TAU * index / count);
        return {
          id: "N" + String(index + 1).padStart(2, "0"),
          index: index,
          theta: angle,
          radius: radius,
          x: radius * Math.cos(angle),
          y: radius * Math.sin(angle)
        };
      })
    };
  }

  function validateRing(ring) {
    if (!ring || !Array.isArray(ring.nodes) || ring.nodes.length < 3) {
      throw new TypeError("Niepoprawny pierścień: wymagane są co najmniej trzy węzły.");
    }
    ring.nodes.forEach(function (node, index) {
      if (!node || typeof node.id !== "string") throw new TypeError("Węzeł " + index + " nie ma identyfikatora.");
      assertFinite(node.theta, "theta[" + index + "]");
      assertFinite(node.radius, "radius[" + index + "]");
      if (node.radius < 0) throw new RangeError("Promień węzła nie może być ujemny.");
    });
    return true;
  }

  function applyAngularPerturbation(ring, options) {
    validateRing(ring);
    const o = options || {};
    const nodeIndex = o.nodeIndex === undefined ? 0 : o.nodeIndex;
    const deltaRadians = o.deltaRadians === undefined ? 5 * DEG : o.deltaRadians;
    if (!Number.isInteger(nodeIndex) || nodeIndex < 0 || nodeIndex >= ring.nodes.length) {
      throw new RangeError("nodeIndex poza zakresem pierścienia.");
    }
    assertFinite(deltaRadians, "deltaRadians");
    const nodes = ring.nodes.map(function (node, index) {
      const theta = normalizeAngle(node.theta + (index === nodeIndex ? deltaRadians : 0));
      return {
        id: node.id,
        index: node.index,
        theta: theta,
        radius: node.radius,
        x: node.radius * Math.cos(theta),
        y: node.radius * Math.sin(theta)
      };
    });
    return { model: ring.model, count: ring.count, radius: ring.radius, nodes: nodes };
  }

  function measureRing(ring) {
    validateRing(ring);
    const ordered = ring.nodes.map(function (node) {
      const theta = normalizeAngle(node.theta);
      return {
        id: node.id,
        index: node.index,
        theta: theta,
        radius: node.radius,
        x: node.radius * Math.cos(theta),
        y: node.radius * Math.sin(theta)
      };
    }).sort(function (a, b) { return a.theta - b.theta; });

    const gaps = ordered.map(function (node, index) {
      const next = ordered[(index + 1) % ordered.length];
      return {
        from: node.id,
        to: next.id,
        radians: normalizeAngle(next.theta - node.theta),
        degrees: normalizeAngle(next.theta - node.theta) / DEG
      };
    });
    const targetGap = TAU / ordered.length;
    const gapSum = gaps.reduce(function (sum, gap) { return sum + gap.radians; }, 0);
    const gapSquaredError = gaps.reduce(function (sum, gap) {
      const difference = gap.radians - targetGap;
      return sum + difference * difference;
    }, 0);
    const centroid = ordered.reduce(function (sum, node) {
      sum.x += node.x / ordered.length;
      sum.y += node.y / ordered.length;
      return sum;
    }, { x: 0, y: 0 });
    const chordLengths = gaps.map(function (gap, index) {
      const a = ordered[index];
      const b = ordered[(index + 1) % ordered.length];
      return Math.hypot(b.x - a.x, b.y - a.y);
    });
    const polygonPerimeter = chordLengths.reduce(function (sum, length) { return sum + length; }, 0);

    return {
      count: ordered.length,
      radiusMin: Math.min.apply(null, ordered.map(function (node) { return node.radius; })),
      radiusMax: Math.max.apply(null, ordered.map(function (node) { return node.radius; })),
      targetGapRadians: targetGap,
      targetGapDegrees: targetGap / DEG,
      gapMinDegrees: Math.min.apply(null, gaps.map(function (gap) { return gap.degrees; })),
      gapMaxDegrees: Math.max.apply(null, gaps.map(function (gap) { return gap.degrees; })),
      gapRmsDeviationRadians: Math.sqrt(gapSquaredError / gaps.length),
      gapRmsDeviationDegrees: Math.sqrt(gapSquaredError / gaps.length) / DEG,
      gapClosureErrorRadians: gapSum - TAU,
      centroid: centroid,
      centroidOffset: Math.hypot(centroid.x, centroid.y),
      polygonPerimeter: polygonPerimeter,
      circleCircumferenceMeanRadius: TAU * ordered.reduce(function (sum, node) { return sum + node.radius; }, 0) / ordered.length,
      nodes: ordered,
      gaps: gaps,
      chordLengths: chordLengths
    };
  }

  function runSingleNodeExperiment(options) {
    const o = options || {};
    const count = o.count === undefined ? 12 : o.count;
    const radius = o.radius === undefined ? 1 : o.radius;
    const nodeIndex = o.nodeIndex === undefined ? 0 : o.nodeIndex;
    const deltaDegrees = o.deltaDegrees === undefined ? 5 : o.deltaDegrees;
    assertFinite(deltaDegrees, "deltaDegrees");
    const baseline = createRing({ count: count, radius: radius });
    const perturbed = applyAngularPerturbation(baseline, {
      nodeIndex: nodeIndex,
      deltaRadians: deltaDegrees * DEG
    });
    const before = measureRing(baseline);
    const after = measureRing(perturbed);
    const originalNode = baseline.nodes[nodeIndex];
    const movedNode = perturbed.nodes[nodeIndex];
    const displacement = Math.hypot(movedNode.x - originalNode.x, movedNode.y - originalNode.y);

    return {
      experimentId: "DAO-NODE-DYNAMICS-12-ONE-001",
      version: "0.1.0",
      model: "ABSTRACT_GEOMETRY",
      assumptions: [
        "Węzły są punktami geometrycznymi rozmieszczonymi na wspólnym okręgu.",
        "Promienie pozostają stałe.",
        "Jednoznacznie przesuwany jest tylko wskazany węzeł.",
        "Nie zdefiniowano sił, mas, tłumienia ani prawa przywracającego równowagę."
      ],
      perturbation: {
        type: "ANGULAR_SINGLE_NODE",
        nodeId: originalNode.id,
        nodeIndex: nodeIndex,
        deltaDegrees: deltaDegrees,
        deltaRadians: deltaDegrees * DEG,
        chordDisplacement: displacement
      },
      baseline: before,
      perturbed: after,
      interpretation: {
        geometryChanged: after.gapRmsDeviationRadians > EPSILON,
        angularOrderPreserved: after.gaps.every(function (gap) { return gap.radians > EPSILON; }),
        closurePreserved: Math.abs(after.gapClosureErrorRadians) < 1e-10,
        physicalStabilityEvaluated: false,
        note: "To eksperyment geometrii statycznej. Bez równania ruchu i sił nie można wnioskować o fizycznej stabilności ani libracji."
      }
    };
  }

  root.DAONodeDynamics = Object.freeze({
    TAU: TAU,
    normalizeAngle: normalizeAngle,
    createRing: createRing,
    validateRing: validateRing,
    applyAngularPerturbation: applyAngularPerturbation,
    measureRing: measureRing,
    runSingleNodeExperiment: runSingleNodeExperiment
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
