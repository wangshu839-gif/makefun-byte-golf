import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputFile = readdirSync(inputDirectory)[0];
const bytes = readFileSync(join(inputDirectory, inputFile));

for (let index = 0; index < bytes.length; index++) {
  const byte = bytes[index];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) {
    bytes[index] = byte ^ 32;
  }
}

writeFileSync(join(outputDirectory, inputFile.replace(/\.in$/, ".out")), bytes);
