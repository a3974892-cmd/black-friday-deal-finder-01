// DealSift hand-in (Node 22, standard library only). The site lives in
// app/ beside this file: plain static files, no build step, every deal in
// its own data module, nothing loaded over the network. This program hands
// it in: it copies app/ and screenshots/ into the output directory and
// writes the dossier the judge reads, using the kit's vendored library
// (vendor/makefun-frontend.ts, unchanged — the scorer rebuilds the dossier
// with its own copy and the two must match byte for byte).
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });

const shotsDir = join(root, "screenshots");
if (existsSync(shotsDir)) {
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
}

// The scorer's caps: at most 4 screenshots of 256 KiB, app/ at most 993
// files and 16 MiB. text_max_bytes shapes the dossier text at 160 KiB.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
