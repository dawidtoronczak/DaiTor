import fs from "node:fs";
import vm from "node:vm";

const file = "app/src/main/assets/syntax/index.html";
const html = fs.readFileSync(file, "utf8");
const scriptPattern = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
let scriptMatch;
let inlineCount = 0;
while ((scriptMatch = scriptPattern.exec(html)) !== null) {
  if (/\bsrc\s*=/.test(scriptMatch[1])) continue;
  inlineCount += 1;
  new vm.Script(scriptMatch[2], { filename: file + "#inline-script-" + inlineCount });
}
if (inlineCount === 0) throw new Error("Nie znaleziono kompletnego skryptu inline.");
const requiredIds = ["dao-studio", "daoGeometrySvg", "daoGeometryList", "daoAstroInbox", "daoAstroSave", "daoAiPanel", "daoCopyContext", "daoMeshDensity", "daoMetricDual", "daoTopologyMeta", "daoOpenChatGPT", "netuNodesList", "netuEdgesList", "axisMatrixView", "addNode", "addEdge", "buildAxisMatrix", "corpusSearch", "corpusTypeFilter", "corpusList", "corpusDetail", "nodeCorpora", "repDisplay", "repScript", "repLanguage", "repTranslit", "repIPA", "addRepresentation", "repInspect", "inspectRepresentation", "representationList", "trSourceProfile", "trTargetProfile", "trMapping", "trInput", "runTranslation", "trResult", "daoPerturbIndex", "daoPerturbDegrees", "runDaoDynamics", "daoDynamicsSummary", "daoDynamicsSvg", "daoDynamicsDetails"];
for (const id of requiredIds) {
  if (!html.includes('id="' + id + '"')) throw new Error("Brak elementu HTML: " + id);
}
const spatialEngine = fs.readFileSync("app/src/main/assets/syntax/dao-spatial-studio.js", "utf8");
new vm.Script(spatialEngine, { filename: "dao-spatial-studio.js" });
if (!html.includes('<script src="dao-spatial-studio.js"></script>')) throw new Error("Brak DAO Spatial Studio w WebView.");
const daoEngine = fs.readFileSync("app/src/main/assets/syntax/dao-node-dynamics.js", "utf8");
new vm.Script(daoEngine, { filename: "dao-node-dynamics.js" });
const repEngine = fs.readFileSync("app/src/main/assets/syntax/representation-engine.js", "utf8");
const translationEngine = fs.readFileSync("app/src/main/assets/syntax/translation-engine.js", "utf8");
const daoKnowledgeEngine = fs.readFileSync("app/src/main/assets/syntax/dao-knowledge-integration.js", "utf8");
new vm.Script(repEngine, { filename: "representation-engine.js" });
new vm.Script(translationEngine, { filename: "translation-engine.js" });
new vm.Script(daoKnowledgeEngine, { filename: "dao-knowledge-integration.js" });
if (!html.includes('<script src="dao-knowledge-integration.js"></script>')) throw new Error("Brak integracyjnego silnika wiedzy DAO w WebView.");
console.log("SYNTAX WebView: składnia JavaScript poprawna; wymagane elementy NETU, Representation, Translation i DAO Dynamics obecne.");
