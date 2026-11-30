import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const bytes = readFileSync(join(here, "dog.png"));
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", bytes);
console.log(`wrote /output/entry.png (${bytes.length} bytes)`);
