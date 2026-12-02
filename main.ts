import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Wi-Fi router, 2026: a blinking box that households kept high on a shelf and unplugged for ten seconds whenever the internet failed, a rite performed with total confidence and no understanding.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${ENTRY}\n`, "utf8");
