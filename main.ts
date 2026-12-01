// Tiny Robot Coffee Buddy Art Jam — entry deliverable.
//
// This program copies the finished artwork (entry.png, sitting next to
// this file) into the output directory, byte for byte, and verifies the
// copy with SHA-256 before reporting success. No re-encoding happens,
// so the artwork delivered is exactly the artwork produced.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

function sha256(filePath: string): string {
  return createHash("sha256").update(readFileSync(filePath)).digest("hex");
}

function main(): void {
  const source = resolve(__dirname, "entry.png");
  const outputDir = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? join(__dirname, "output"),
  );
  mkdirSync(outputDir, { recursive: true });

  const destination = join(outputDir, "entry.png");
  // Plain byte-for-byte copy: the PNG is delivered untouched, never
  // decoded or re-encoded, so the hash check below is meaningful.
  copyFileSync(source, destination);

  const sourceHash = sha256(source);
  const destinationHash = sha256(destination);
  if (sourceHash !== destinationHash) {
    throw new Error(
      `SHA-256 mismatch: source ${sourceHash} != copy ${destinationHash}`,
    );
  }

  console.log(`Copied entry.png to ${destination}`);
  console.log(`SHA-256 verified: ${destinationHash}`);
}

main();
