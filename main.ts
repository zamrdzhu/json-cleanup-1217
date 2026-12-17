// Writes the judged entry text: a self-contained Node.js 22 program
// (standard library only) for the JSON cleanup task. The program text
// below is kept under the 1000-character gate and is exactly what the
// judge compares: first record per id, ascending numeric id order,
// every field preserved, nothing else on stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// JSON cleanup: first record per id, ascending numeric id.
// Node.js 22, standard library only; input is always valid.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One O(n) pass (average O(1) Map lookup): keep the first record
// for each id and drop later
// duplicates, whatever their other fields hold. Records are never
// modified, so every field of each survivor is preserved exactly.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort survivors in O(m log m). Branch comparison is numeric, so
// negatives and large safe integers order correctly, never as
// strings and with no subtraction-overflow risk. [] stays [].
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

// Exactly the resulting JSON array on stdout, nothing else.
process.stdout.write(JSON.stringify(cleaned));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
