import fs from "node:fs";
import vm from "node:vm";

const file = "app/src/main/assets/syntax/index.html";
const html = fs.readFileSync(file, "utf8");
const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)];
if (!scripts.length) throw new Error("Nie znaleziono skryptu inline.");
for (let i = 0; i < scripts.length; i++) {
  new vm.Script(scripts[i][1], { filename: file + "#script-" + (i + 1) });
}
const requiredIds = ["netuNodesList", "netuEdgesList", "axisMatrixView", "addNode", "addEdge", "buildAxisMatrix"];
for (const id of requiredIds) {
  if (!html.includes('id="' + id + '"')) throw new Error("Brak elementu HTML: " + id);
}
console.log("SYNTAX WebView: składnia JavaScript poprawna; wymagane elementy NETU obecne.");
