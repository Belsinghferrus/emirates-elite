import { readFileSync, readdirSync, existsSync } from "node:fs";

const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const keys = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v) ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]
  );

const files = ["{l}.json", ...readdirSync("src/messages/pages/en").map((f) => `pages/{l}/${f}`)];
let ok = true;

for (const tpl of files) {
  const base = new Set(keys(read(`src/messages/${tpl.replace("{l}", "en")}`)));
  for (const l of ["fr", "ar"]) {
    const path = `src/messages/${tpl.replace("{l}", l)}`;
    if (!existsSync(path)) { ok = false; console.log(`✗ missing file: ${path}`); continue; }
    const other = new Set(keys(read(path)));
    const missing = [...base].filter((k) => !other.has(k));
    const extra = [...other].filter((k) => !base.has(k));
    if (missing.length || extra.length) ok = false;
    if (missing.length) console.log(`✗ ${path}: missing\n  ${missing.join("\n  ")}`);
    if (extra.length) console.log(`! ${path}: extra\n  ${extra.join("\n  ")}`);
  }
}
console.log(ok ? "✓ All locales match en" : "");
process.exit(ok ? 0 : 1);