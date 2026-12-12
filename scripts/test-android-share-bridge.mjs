import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const manifest = readFileSync("app/src/main/AndroidManifest.xml", "utf8");
const activity = readFileSync("app/src/main/java/org/daitor/syntax/MainActivity.kt", "utf8");
const html = readFileSync("app/src/main/assets/syntax/index.html", "utf8");

assert.match(manifest, /android\.intent\.action\.SEND/);
assert.match(manifest, /android:mimeType="text\/plain"/);
assert.match(manifest, /android:mimeType="image\/\*"/);
assert.match(activity, /Intent\.ACTION_SEND/);
assert.match(activity, /MAX_SHARED_IMAGE_BYTES = 20L \* 1024L \* 1024L/);
assert.match(activity, /InternalStoragePathHandler/);
assert.match(activity, /syntax:share/);
assert.match(activity, /private var pageReady = false/);
assert.match(activity, /!pageReady \|\| pendingShares\.isEmpty\(\)/);
assert.match(html, /window\.addEventListener\("syntax:share"/);
assert.match(html, /startsWith\("https:\/\/appassets\.androidplatform\.net\/shared\/"\)/);
assert.match(html, /Tekst ze Stellarium przygotowany/);
console.log("Android Share Bridge contract: 12 assertions passed.");
