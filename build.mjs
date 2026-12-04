import { cp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";

const source = new URL("../public/", import.meta.url);
const output = new URL("../www/", import.meta.url);

if (!existsSync(source)) {
  throw new Error("Missing public directory.");
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
console.log("Web assets copied to www/.");
