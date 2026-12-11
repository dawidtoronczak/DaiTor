import fs from "node:fs";

const file = "app/src/main/assets/syntax/corpus-registry.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));
if (data.schema_version !== "0.2") throw new Error("Nieobsługiwana wersja rejestru korpusów.");
if (!Array.isArray(data.corpora) || data.corpora.length < 40) throw new Error("Rejestr korpusów jest niepełny.");
const ids = new Set();
for (const corpus of data.corpora) {
  if (!corpus.id || !corpus.label || !corpus.type) throw new Error("Korpus bez ID, nazwy lub typu.");
  if (ids.has(corpus.id)) throw new Error("Powtórzone ID korpusu: " + corpus.id);
  ids.add(corpus.id);
  if (corpus.weight !== null) throw new Error("Wagi korpusów muszą pozostać nieustalone.");
}
for (const id of ["CORPUS-CHINA-YIJING","CORPUS-CHINA-LUOSHU","CORPUS-CHINA-WUXING","CORPUS-CHINA-YINYANG","CORPUS-QABALAH","CORPUS-HERM-QAB","CORPUS-SETHIAN","CORPUS-VALENTINIAN","CORPUS-BASILIDIAN","CORPUS-QUMRAN","CORPUS-NAG-HAMMADI","CORPUS-ELEPHANTINE","CORPUS-HEBREW-GEM","CORPUS-GREEK-ISO","CORPUS-ARAB-ABJ"]) {
  if (!ids.has(id)) throw new Error("Brak wymaganego odrębnego korpusu: " + id);
}
if (data.weight_model?.status !== "deferred") throw new Error("Status wag musi być odroczony.");
console.log("SYNTAX corpus registry: " + data.corpora.length + " unikalnych korpusów; wagi odroczone; rozdzielenie korpusów zachowane.");
