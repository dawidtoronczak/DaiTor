import fs from "node:fs";

const base = "app/src/main/assets/syntax/";
const taxonomy = JSON.parse(fs.readFileSync(base + "math-taxonomy.json", "utf8"));
const domainRegistry = JSON.parse(fs.readFileSync(base + "knowledge-domains.json", "utf8"));
const schema = JSON.parse(fs.readFileSync(base + "knowledge-schema.json", "utf8"));
const seed = JSON.parse(fs.readFileSync(base + "knowledge-seed.json", "utf8"));
const mathIds = taxonomy.domains.map(x => x.id);
const knowledgeIds = domainRegistry.domains.map(x => x.id);
if (mathIds.length < 20 || new Set(mathIds).size !== mathIds.length) throw new Error("Taksonomia matematyki: liczba domen lub unikalność ID niepoprawna.");
if (new Set(knowledgeIds).size !== knowledgeIds.length) throw new Error("Rejestr domen wiedzy zawiera powtórzone ID.");
if (!schema.entities.KnowledgeNode || !schema.entities.ProvenanceRef || !schema.entities.RelationEdge) throw new Error("Brak wymaganych typów encji.");
const nodeIds = seed.nodes.map(x => x.id);
if (new Set(nodeIds).size !== nodeIds.length) throw new Error("Seed wiedzy zawiera powtórzone ID.");
for (const n of seed.nodes) {
  if (!n.id || !n.title || !n.definition || !n.epistemic_status || !Array.isArray(n.provenance) || !n.provenance.length) throw new Error("Niekompletny rekord: " + (n.id || "bez ID"));
  for (const d of n.domain_ids || []) {
    if (d.startsWith("MATH-") && !mathIds.includes(d)) throw new Error("Nieznana domena matematyczna " + d + " w " + n.id);
    if (!d.startsWith("MATH-") && !knowledgeIds.includes(d)) throw new Error("Nieznana domena wiedzy " + d + " w " + n.id);
  }
  const mathematical = (n.domain_ids || []).some(d => d.startsWith("MATH-"));
  if (mathematical && typeof n.formula !== "string") throw new Error("Rekord matematyczny wymaga jawnej formuły tekstowej: " + n.id);
  if (!mathematical && n.formula !== null && typeof n.formula !== "string") throw new Error("Nieprawidłowe pole formula dla " + n.id);
  for (const target of n.related_node_ids || []) if (!nodeIds.includes(target)) throw new Error("Nieznany węzeł relacji " + target + " w " + n.id);
}
if (taxonomy.policy.weighting !== "DEFERRED") throw new Error("Wagi domen muszą pozostać odroczone.");
console.log("SYNTAX Knowledge: " + mathIds.length + " domen matematyki, " + knowledgeIds.length + " domen wiedzy, " + seed.nodes.length + " rekordów startowych; ID, domeny i pochodzenie poprawne.");
