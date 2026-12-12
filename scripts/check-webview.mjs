import fs from "node:fs";
import vm from "node:vm";

const file = "app/src/main/assets/syntax/index.html";
const html = fs.readFileSync(file, "utf8");
const start = html.indexOf("<script>");
const end = html.indexOf("</script>", start);
if (start < 0 || end < 0) throw new Error("Nie znaleziono kompletnego skryptu inline.");
const source = html.slice(start + "<script>".length, end);
new vm.Script(source, { filename: file + "#inline-script" });
const requiredIds = ["netuNodesList", "netuEdgesList", "axisMatrixView", "addNode", "addEdge", "buildAxisMatrix", "corpusSearch", "corpusTypeFilter", "corpusList", "corpusDetail", "nodeCorpora", "repDisplay", "repScript", "repLanguage", "repTranslit", "repIPA", "addRepresentation", "repInspect", "inspectRepresentation", "representationList", "trSourceProfile", "trTargetProfile", "trMapping", "trInput", "runTranslation", "trResult", "deltaCalculate", "deltaOpacity", "deltaVectorResult", "deltaProjectionSvg", "deltaSave"];
for (const id of requiredIds) {
  if (!html.includes('id="' + id + '"')) throw new Error("Brak elementu HTML: " + id);
}
const repEngine = fs.readFileSync("app/src/main/assets/syntax/representation-engine.js", "utf8");
const translationEngine = fs.readFileSync("app/src/main/assets/syntax/translation-engine.js", "utf8");
const deltaEngine = fs.readFileSync("app/src/main/assets/syntax/delta-projection-engine.js", "utf8");
new vm.Script(repEngine, { filename: "representation-engine.js" });
new vm.Script(translationEngine, { filename: "translation-engine.js" });
new vm.Script(deltaEngine, { filename: "delta-projection-engine.js" });
console.log("SYNTAX WebView: składnia JavaScript poprawna; wymagane elementy NETU, Representation i Translation obecne.");
