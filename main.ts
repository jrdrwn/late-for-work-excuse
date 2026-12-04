import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm late — my car key died and the spare is locked inside the car, which is the whole point of a spare.";

if (process.argv.includes("--verify")) {
  const singleLine = !ENTRY.includes("\n");
  const ok =
    ENTRY.length >= 1 && ENTRY.length <= 120 && ENTRY.trim().length > 0 && singleLine;
  console.log(`entry: ${ENTRY}`);
  console.log(`chars: ${ENTRY.length} (gate 1-120)`);
  console.log(`single line: ${singleLine}`);
  console.log(ok ? "PASS" : "FAIL");
  process.exit(ok ? 0 : 1);
}

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 120 || !ENTRY.trim()) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
