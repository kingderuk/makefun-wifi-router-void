// make.fun entry: the Wi-Fi router dropped-call excuse on make.fun, 122 characters inside the 160-character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "Your call wasn't dropped, it was load-balanced into the void — the void had the strongest signal and the fewest questions.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
