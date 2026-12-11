import fs from "node:fs";

const base = "app/src/main/assets/syntax/";
const taxonomy = JSON.parse(fs.readFileSync(base + "math-taxonomy.json", "utf8"));
const schema = JSON.parse(fs.readFileSync(base + "knowledge-schema.json", "utf8"));
const seed = JSON.parse(fs.readFileSync(base + "knowledge-seed.json", "utf8"));
const ids = taxonomy.domains.map(x => x.id);
if (ids.length < 20 || new Set(ids).size !== ids.length) throw new Error("Taksonomia matematyki: liczba domen lub unikalność ID niepoprawna.");
if (!schema.entities.KnowledgeNode || !schema.entities.ProvenanceRef || !schema.entities.RelationEdge) throw new Error("Brak wymaganych typów encji.");
const nodeIds = seed.nodes.map(x => x.id);
if (new Set(nodeIds).size !== nodeIds.length) throw new Error("Seed wiedzy zawiera powtórzone ID.");
for (const n of seed.nodes) {
  if (!n.id || !n.title || !n.definition || !n.epistemic_status || !n.provenance?.length) throw new Error("Niekompletny rekord: " + (n.id || "bez ID"));
  for (const d of n.domain_ids) if (!ids.includes(d)) throw new Error("Nieznana domena " + d + " w " + n.id);
  if (n.formula === null || typeof n.formula !== "string") throw new Error("Brak jawnego pola formula dla " + n.id);
}
if (taxonomy.policy.weighting !== "DEFERRED") throw new Error("Wagi domen muszą pozostać odroczone.");
console.log("SYNTAX Knowledge: " + ids.length + " domen matematyki, " + seed.nodes.length + " rekordów startowych; ID, domeny i pochodzenie poprawne.");
