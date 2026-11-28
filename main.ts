// makefun-ex-entry — "One Word From Your Ex".
// Writes one short text to /output/entry.txt. The text is embedded below;
// the program reads nothing, fetches nothing, and writes nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Exactly one word an ex would use to describe you — funny,
// painfully honest, relatable. Final wording, picked for the judge's
// brief: it stings because it is true, not because it only insults.
const TEXT = `Unavailable`;

// The grader mounts the output directory at /output and sets
// MAKEFUN_OUTPUT_DIR to it; outside the grader it can be pointed
// at a scratch directory instead. A path read from the environment
// as data, with a plain fallback, exactly as the kit's own entries do.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
