// Pulls every inline <script type="module"> out of index.html and syntax-checks it with Node,
// and checks the importmap is valid JSON. Runs without a browser.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const map = html.match(/<script type="importmap">([\s\S]*?)<\/script>/);
if (!map) throw new Error("importmap missing");
const imports = JSON.parse(map[1]).imports;
for (const k of ["three", "three/addons/", "@dimforge/rapier3d-compat"]) if (!imports[k]) throw new Error(`importmap lacks ${k}`);
const mods = [...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
if (!mods.length) throw new Error("no module script found");
const dir = mkdtempSync(join(tmpdir(), "candor-"));
mods.forEach((src, i) => {
  const f = join(dir, `m${i}.mjs`);
  writeFileSync(f, src);
  execFileSync(process.execPath, ["--check", f], { stdio: "inherit" });
});
console.log(`ok: importmap + ${mods.length} module script(s) parse`);
