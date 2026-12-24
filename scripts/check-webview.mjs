import fs from "node:fs";
import vm from "node:vm";

const file = "app/src/main/assets/syntax/index.html";
const html = fs.readFileSync(file, "utf8");
const start = html.indexOf("<script>");
const end = html.indexOf("</script>", start);
if (start < 0 || end < 0) throw new Error("Nie znaleziono kompletnego skryptu inline.");
const source = html.slice(start + "<script>".length, end);
new vm.Script(source, { filename: file + "#inline-script" });
const requiredIds = ["netuNodesList", "netuEdgesList", "axisMatrixView", "addNode", "addEdge", "buildAxisMatrix", "corpusSearch", "corpusTypeFilter", "corpusList", "corpusDetail", "nodeCorpora", "repDisplay", "repScript", "repLanguage", "repTranslit", "repIPA", "addRepresentation", "repInspect", "inspectRepresentation", "representationList", "trSourceProfile", "trTargetProfile", "trMapping", "trInput", "runTranslation", "trResult"];
for (const id of requiredIds) {
  if (!html.includes('id="' + id + '"')) throw new Error("Brak elementu HTML: " + id);
}
const repEngine = fs.readFileSync("app/src/main/assets/syntax/representation-engine.js", "utf8");
const translationEngine = fs.readFileSync("app/src/main/assets/syntax/translation-engine.js", "utf8");
new vm.Script(repEngine, { filename: "representation-engine.js" });
new vm.Script(translationEngine, { filename: "translation-engine.js" });
console.log("SYNTAX WebView: składnia JavaScript poprawna; wymagane elementy NETU, Representation i Translation obecne.");

// External scripts must be closed individually; an unclosed script element swallows all following markup.
const externalScripts = [...html.matchAll(/<script\\s+src="[^"]+">/g)];
for (const match of externalScripts) {
  const close = html.indexOf("</script>", match.index + match[0].length);
  const nextOpen = html.indexOf("<script", match.index + match[0].length);
  if (close < 0 || (nextOpen >= 0 && nextOpen < close)) {
    throw new Error("Niezamknięty element script: " + match[0]);
  }
}
if (externalScripts.length < 10) throw new Error("Nieoczekiwanie mało modułów zewnętrznych: " + externalScripts.length);

for (const path of ["app/src/main/assets/syntax/cosmos-engine.js", "app/src/main/assets/syntax/unified-workspace.js"]) {
  const source = fs.readFileSync(path, "utf8");
  new vm.Script(source, { filename: path });
}
if (!html.includes('src="./cosmos-engine.js"') || !html.includes('src="./unified-workspace.js"')) {
  throw new Error("Brak modułów Unified Workspace w dokumencie WebView.");
}
