import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence standup alibi: a very specific cat, a laptop, and a promotion nobody approved.
const LINE =
  "I missed standup because my cat sat on my laptop, opened 400 tabs, joined a stranger's Zoom, and is now somehow that team's scrum master.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
