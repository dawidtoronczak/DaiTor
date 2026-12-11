import fs from "node:fs";
import vm from "node:vm";

const file = "app/src/main/assets/syntax/index.html";
const html = fs.readFileSync(file, "utf8");
const start = html.indexOf("<script>");
const end = html.indexOf("</script>", start);
if (start < 0 || end < 0) throw new Error("Nie znaleziono kompletnego skryptu inline.");
const source = html.slice(start + "<script>".length, end);
new vm.Script(source, { filename: file + "#inline-script" });
const requiredIds = ["netuNodesList", "netuEdgesList", "axisMatrixView", "addNode", "addEdge", "buildAxisMatrix", "corpusSearch", "corpusTypeFilter", "corpusList", "corpusDetail", "nodeCorpora"];
for (const id of requiredIds) {
  if (!html.includes('id="' + id + '"')) throw new Error("Brak elementu HTML: " + id);
}
console.log("SYNTAX WebView: składnia JavaScript poprawna; wymagane elementy NETU obecne.");
