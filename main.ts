// Fastest CSV Dedupe Sprint in Node (make.fun program/v1 entry).
// The grader runs this file; it writes the judged Node program, main.mjs,
// to /output/entry.txt (gate: 1-1000 UTF-8 chars). The program is tiny and
// fast: one whole-file read, one split, one Set pass over whole lines, one
// join, one write. No CSV parsing is needed because rows compare as whole
// lines, so quoted commas, quotes and spaces survive byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// main.mjs - CSV dedupe: header once, unchanged; exact duplicate data
// rows removed (whole-line compare, first occurrence, original order);
// one trailing empty line ignored; every output line ends in a newline.
// One read, one split, one Set pass, one join, one write - no per-row
// parsing, so quoted commas and spaces survive byte for byte.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
const name = process.argv[2] ?? readdirSync("/input").find(f => f.endsWith(".in"));
const lines = readFileSync("/input/" + name, "utf8").split("\\n");
if (lines.at(-1) === "") lines.pop();
const seen = new Set(), out = [];
for (let i = 0; i < lines.length; i++) {
  const line = lines[i].replace(/\\r$/, "");
  if (i === 0 || !seen.has(line)) { if (i) seen.add(line); out.push(line); }
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/" + name.replace(/\\.in$/, ".out"),
  out.length ? out.join("\\n") + "\\n" : "");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
console.log("entry.txt bytes:", Buffer.byteLength(program));
