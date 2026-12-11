/* SYNTAX Organization & Topology Engine 0.1.0 */
(function (root) {
  "use strict";
  const LEVELS = ["CORPUS","CATALOGUE","DIVISION","CATEGORY","SUBCATEGORY","GROUP","SUBGROUP","MODEL","COMPONENT","RECORD"];
  const TOPOLOGIES = ["TREE","POLYTREE","DIRECTED_GRAPH","UNDIRECTED_GRAPH","MULTIGRAPH","BIPARTITE_GRAPH","MATRIX_RELATION","LATTICE_PARTIAL_ORDER","NETWORK","GEOMETRIC_COMPLEX","POLYHEDRAL_DUAL_GRAPH","HYPERGRAPH","TEMPORAL_GRAPH","FLOW_PIPELINE","MULTILAYER_NETWORK"];
  const RELATIONS = ["STR","GEO","MAT","PHY","SEM","HIS","CAU","ANA","TRN"];
  const has = (v) => typeof v === "string" && v.trim().length > 0;
  function validateShare(m) {
    const errors = [];
    if (!m || !has(m.id) || !has(m.subject_id) || !has(m.parent_id) || !has(m.metric_id) || !has(m.scope_id)) errors.push("Brak identyfikatora, obiektu, rodzica, miary lub zakresu.");
    if (!Number.isFinite(m?.numerator) || m.numerator < 0) errors.push("Licznik musi być nieujemną liczbą.");
    if (!Number.isFinite(m?.denominator) || m.denominator <= 0) errors.push("Mianownik musi być dodatni.");
    if (Number.isFinite(m?.numerator) && Number.isFinite(m?.denominator) && m.numerator > m.denominator) errors.push("Licznik nie może przekraczać mianownika.");
    if (!has(m?.unit)) errors.push("Brak jednostki miary.");
    if (!Array.isArray(m?.provenance) || !m.provenance.length) errors.push("Udział wymaga pochodzenia/źródła.");
    return { valid: errors.length === 0, errors };
  }
  function calculateShare(m) {
    const check = validateShare(m);
    if (!check.valid) return { valid: false, errors: check.errors };
    return { valid: true, id: m.id, subject_id: m.subject_id, parent_id: m.parent_id, metric_id: m.metric_id, scope_id: m.scope_id, numerator: m.numerator, denominator: m.denominator, unit: m.unit, percentage: (m.numerator / m.denominator) * 100, provenance: m.provenance };
  }
  function validatePartition(measures, options = {}) {
    const errors = [];
    if (!Array.isArray(measures) || !measures.length) return { valid:false, errors:["Partycja wymaga co najmniej jednego udziału."] };
    const calculated = measures.map(calculateShare);
    calculated.forEach(x => { if (!x.valid) errors.push(...x.errors); });
    if (errors.length) return { valid:false, errors };
    const first = calculated[0];
    for (const x of calculated) {
      if (x.parent_id !== first.parent_id || x.metric_id !== first.metric_id || x.scope_id !== first.scope_id || x.denominator !== first.denominator || x.unit !== first.unit) errors.push("Udziały partycji muszą mieć wspólnego rodzica, miarę, zakres, mianownik i jednostkę.");
    }
    const ids = calculated.map(x => x.subject_id);
    if (new Set(ids).size !== ids.length) errors.push("Powtórzony obiekt w partycji.");
    const total = calculated.reduce((s,x) => s + x.numerator, 0);
    if (total > first.denominator) errors.push("Suma liczników przekracza mianownik.");
    if (options.complete === true && total !== first.denominator) errors.push("Kompletna partycja musi pokrywać dokładnie 100% mianownika.");
    return { valid: errors.length === 0, errors, total_numerator:total, denominator:first.denominator, coverage_percentage:total / first.denominator * 100, shares:calculated };
  }
  function validateNode(node) {
    const errors = [];
    if (!node || !has(node.id) || !has(node.label)) errors.push("Węzeł wymaga ID i etykiety.");
    if (!LEVELS.includes(node?.kind)) errors.push("Nieznany poziom hierarchii.");
    for (const field of ["parent_ids","topology_ids","corpus_ids","provenance"]) if (!Array.isArray(node?.[field])) errors.push("Pole " + field + " musi być tablicą.");
    if (Array.isArray(node?.provenance) && !node.provenance.length) errors.push("Węzeł wymaga pochodzenia.");
    return {valid:errors.length===0,errors};
  }
  function validateTopology(t) {
    const errors = [];
    if (!t || !has(t.id) || !TOPOLOGIES.includes(t.type)) errors.push("Niepoprawne ID lub typ topologii.");
    if (!Array.isArray(t?.scope_node_ids) || !t.scope_node_ids.length) errors.push("Topologia wymaga zakresu węzłów.");
    if (!Array.isArray(t?.edge_ids)) errors.push("Topologia wymaga listy identyfikatorów krawędzi.");
    if (!Array.isArray(t?.provenance) || !t.provenance.length) errors.push("Topologia wymaga pochodzenia.");
    return {valid:errors.length===0,errors};
  }
  function validateEdge(e) {
    const errors = [];
    if (!e || !has(e.id) || !has(e.from_id) || !has(e.to_id)) errors.push("Krawędź wymaga ID i dwóch końców.");
    if (!RELATIONS.includes(e?.relation_type)) errors.push("Nieznany typ relacji.");
    if (!["directed","undirected"].includes(e?.direction)) errors.push("Nieznany kierunek relacji.");
    if (!has(e?.epistemic_status)) errors.push("Relacja wymaga statusu epistemicznego.");
    if (!Array.isArray(e?.provenance) || !e.provenance.length) errors.push("Relacja wymaga pochodzenia.");
    return {valid:errors.length===0,errors};
  }
  root.SyntaxOrganization = Object.freeze({LEVELS,TOPOLOGIES,RELATIONS,validateShare,calculateShare,validatePartition,validateNode,validateTopology,validateEdge});
})(typeof globalThis !== "undefined" ? globalThis : this);
