(function (root) {
  "use strict";
  const MODULE_STATES = new Set(["IMPLEMENTED","MERGED_MODULE","OPEN_PULL_REQUEST","SPECIFICATION","RESEARCH_BACKLOG","INVENTORY_ONLY"]);
  const EPISTEMIC = new Set(["MATHEMATICAL_DEFINITION","COMPUTATIONALLY_VERIFIED","SCIENTIFIC_MODEL","HISTORICAL_DESCRIPTION","TRADITIONAL_CLAIM","HYPOTHESIS","INTERPRETATION","ANALOGY","UNVERIFIED"]);
  const RELATIONS = new Set(["STR","GEO","MAT","PHY","SEM","HIS","CAU","ANA","TRN"]);
  function uniqueById(items, label) {
    if (!Array.isArray(items)) throw new TypeError(label + " musi być tablicą.");
    const map = new Map();
    for (const item of items) {
      if (!item || typeof item.id !== "string" || !item.id.trim()) throw new TypeError(label + " zawiera rekord bez ID.");
      if (map.has(item.id)) throw new Error("Powtórzone ID " + label + ": " + item.id);
      map.set(item.id, item);
    }
    return map;
  }
  function create(data) {
    if (!data || data.schema_version !== "0.1.0" || data.dataset_id !== "DAO-INTEGRATED-KNOWLEDGE-MAP-001") {
      throw new TypeError("Nieobsługiwana mapa integracyjna DAO.");
    }
    const modules = uniqueById(data.modules, "modułów");
    const nodes = uniqueById(data.knowledge_nodes, "węzłów wiedzy");
    const relations = uniqueById(data.relations, "relacji");
    const tracks = uniqueById(data.research_tracks, "ścieżek badawczych");
    for (const module of modules.values()) {
      if (!module.name || !MODULE_STATES.has(module.state) || !Array.isArray(module.depends_on)) throw new Error("Niepoprawny moduł: " + module.id);
      for (const dependency of module.depends_on) if (!modules.has(dependency)) throw new Error("Nieznana zależność " + dependency + " w " + module.id);
    }
    for (const node of nodes.values()) {
      if (!node.title || !node.domain || !EPISTEMIC.has(node.epistemic_status) || !node.statement || !node.caveat || !node.source_review) throw new Error("Niekompletny węzeł wiedzy: " + node.id);
      if (!Array.isArray(node.source_refs)) throw new Error("Brak source_refs[] w " + node.id);
    }
    for (const relation of relations.values()) {
      if (!nodes.has(relation.from_id) || !nodes.has(relation.to_id)) throw new Error("Relacja wskazuje nieznany węzeł: " + relation.id);
      if (!RELATIONS.has(relation.relation_type) || !EPISTEMIC.has(relation.epistemic_status) || !relation.claim) throw new Error("Niepoprawna relacja: " + relation.id);
    }
    for (const track of tracks.values()) {
      if (!track.name || !Array.isArray(track.node_ids) || !Array.isArray(track.questions)) throw new Error("Niekompletna ścieżka badawcza: " + track.id);
      for (const id of track.node_ids) if (!nodes.has(id)) throw new Error("Ścieżka " + track.id + " wskazuje nieznany węzeł " + id);
    }
    const copy = value => JSON.parse(JSON.stringify(value));
    return Object.freeze({
      version: data.schema_version,
      datasetId: data.dataset_id,
      listModules: state => copy(Array.from(modules.values()).filter(x => !state || x.state === state)),
      getModule: id => modules.has(id) ? copy(modules.get(id)) : null,
      listKnowledgeNodes: domain => copy(Array.from(nodes.values()).filter(x => !domain || x.domain === domain)),
      getKnowledgeNode: id => nodes.has(id) ? copy(nodes.get(id)) : null,
      listRelations: type => copy(Array.from(relations.values()).filter(x => !type || x.relation_type === type)),
      getRelationsFor: id => copy(Array.from(relations.values()).filter(x => x.from_id === id || x.to_id === id)),
      listResearchTracks: () => copy(Array.from(tracks.values())),
      getResearchTrack: id => tracks.has(id) ? copy(tracks.get(id)) : null,
      audit: () => {
        const counts = {};
        for (const module of modules.values()) counts[module.state] = (counts[module.state] || 0) + 1;
        const sourceReview = {};
        for (const node of nodes.values()) sourceReview[node.source_review] = (sourceReview[node.source_review] || 0) + 1;
        return {module_count:modules.size,knowledge_node_count:nodes.size,relation_count:relations.size,research_track_count:tracks.size,module_states:counts,source_review_states:sourceReview,orphan_dependencies:[],orphan_relations:[],unknown_is_zero:false,analogy_is_causation:false};
      }
    });
  }
  async function load(url) {
    if (typeof fetch !== "function") throw new Error("Brak fetch; użyj create(data) z przekazanym rejestrem.");
    const response = await fetch(url || "./dao-knowledge-registry.json", {cache:"no-store"});
    if (!response.ok) throw new Error("Nie udało się wczytać rejestru DAO: HTTP " + response.status);
    return create(await response.json());
  }
  const api = Object.freeze({create,load});
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SyntaxDaoKnowledge = api;
  if (root.document && typeof root.document.addEventListener === "function") {
    root.document.addEventListener("DOMContentLoaded", function () {
      load().then(function (registry) {
        root.SYNTAX_DAO_KNOWLEDGE = registry;
        root.SYNTAX_DAO_KNOWLEDGE_STATUS = "READY";
      }).catch(function (error) {
        root.SYNTAX_DAO_KNOWLEDGE_STATUS = "ERROR";
        root.SYNTAX_DAO_KNOWLEDGE_ERROR = String(error && error.message || error);
      });
    });
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
