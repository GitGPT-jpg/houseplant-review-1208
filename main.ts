import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text = "3 out of 5: he remembers I exist every eleven days, always just after searching 'why are my plant's leaves yellow' — but the light is good, so I stay.";

if (text.length > 199) {
  throw new Error(`Entry too long: ${text.length} chars (limit 199)`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
