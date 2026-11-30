import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest thing my washing machine would say.
const LIMIT = 280;
const text = "You call it \"delicates.\" I call it the cycle where you stare through the glass like I'm about to hurt your silk. I have never once hurt your silk. The lace thing in 2019 was the dryer, and deep down we both know it.";

const n = [...text].length;
if (!text.trim() || n > LIMIT) throw new Error(`entry is ${n} characters, limit ${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
