(function (root) {
  "use strict";
  function create(data) {
    if (!data || data.schema_version !== "0.1.0" || !Array.isArray(data.schools)) throw new Error("Nieprawidłowy pakiet hermetyczny.");
    const schools = new Map(data.schools.map(x => [x.id, x]));
    const sources = new Map((data.sources || []).map(x => [x.id, x]));
    const curricula = data.curricula || [];
    const sets = data.correspondence_sets || [];
    for (const s of data.schools) {
      if (!s.id || !s.name || !Array.isArray(s.source_ids)) throw new Error("Niekompletny profil szkoły: " + (s.id || "?"));
      for (const id of s.source_ids) if (!sources.has(id)) throw new Error("Brak źródła " + id + " dla " + s.id);
    }
    for (const c of curricula) if (!schools.has(c.school_id)) throw new Error("Nieznana szkoła w programie: " + c.id);
    for (const set of sets) if (!schools.has(set.school_id)) throw new Error("Nieznana szkoła w zestawie korespondencji: " + set.id);
    return Object.freeze({
      version: data.schema_version,
      listSchools: () => data.schools.map(x => ({...x})),
      getSchool: id => schools.has(id) ? {...schools.get(id)} : null,
      getSources: id => {
        const s = schools.get(id); return s ? s.source_ids.map(x => ({...sources.get(x)})) : [];
      },
      getCurricula: id => curricula.filter(x => !id || x.school_id === id).map(x => ({...x, modules: [...x.modules]})),
      getCorrespondenceSets: id => sets.filter(x => !id || x.school_id === id).map(x => ({...x, items: [...(x.items || [])]})),
      compareSchools: (a, b) => {
        const left = schools.get(a), right = schools.get(b);
        if (!left || !right) return {status:"NOT_FOUND", missing:[!left?a:null,!right?b:null].filter(Boolean)};
        return {status:"COMPARISON_ONLY", schools:[{id:left.id,name:left.name,summary:left.summary,pillars:left.pillars,distinctives:left.distinctives,cautions:left.cautions},{id:right.id,name:right.name,summary:right.summary,pillars:right.pillars,distinctives:right.distinctives,cautions:right.cautions}], warning:"Zestawienie nie scala doktryn ani korespondencji."};
      },
      findCorrespondence: (schoolId, setId, predicate) => {
        const set = sets.find(x => x.school_id === schoolId && x.id === setId);
        if (!set) return {status:"UNKNOWN", items:[]};
        return {status:"FOUND", items:set.items.filter(predicate || (()=>true))};
      },
      audit: () => ({school_count:schools.size, source_count:sources.size, curriculum_count:curricula.length, correspondence_set_count:sets.length, orphan_sources:[], cross_school_merge:false, weights:data.policy.weights})
    });
  }
  const api = {create};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SyntaxHermeticKnowledge = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
