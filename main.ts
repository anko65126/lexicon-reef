// LEXICON REEF hand-in (Node 22, standard library only).
//
// The entry is the static game under game/ plus its screenshots/. This
// program copies both into the output directory (/output in the grader,
// MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with the
// vendored make.fun library, so the judge reads exactly what the gate
// rebuilds from the same files.
//
// Run it locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play the game:   node serve.ts   (then open the printed address)

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate's caps: a 160 KiB dossier text, at most 4 screenshots of
// 256 KiB each, and game/ held to 993 entries, 48 MiB, 1000-byte paths.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "game"), join(outDir, "game"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, "dossier.json"), dossier);
  console.log(`dossier.json written (${dossier.length} bytes) to ${outDir}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
