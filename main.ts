// One line from a mosquito that found you at 3 a.m. — and let Mara take the slap.
// Revision: the guard below also rejects a second sentence sneaking in as
// an explanation, because the brief allows exactly one line and nothing after it.
// The joke's engine is the misdirected slap: Mara, named and asleep beside
// the target, pays for a bite she never felt — consequence already done.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3:09 behind Mara's pillow, I bit your earlobe twice and watched you slap her awake for it.";

// Brief gate: 1-100 chars, one line, must name the time, a place in the
// room, and where on the body the bite landed. Validate all three here so
// a careless edit fails loudly instead of at grading.
if (line.length < 1 || line.length > 100) throw new Error(`entry is ${line.length} chars, gate is 1-100`);
if (/[\r\n]/.test(line)) throw new Error("entry must stay on one line");
if ((line.match(/\./g) ?? []).length !== 1) throw new Error("entry must be a single sentence");
if (line !== line.trim()) throw new Error("entry has stray outer whitespace");
for (const required of ["3:09", "pillow", "earlobe", "Mara", "twice"]) {
  if (!line.includes(required)) throw new Error(`entry lost required detail: ${required}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || ".";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
try { chmodSync(outPath, 0o644); } catch {}

const back = readFileSync(outPath, "utf8");
if (back !== line + "\n") throw new Error("read-back does not match the entry line");
console.log(`wrote ${outPath} (${line.length} chars, read-back verified)`);
