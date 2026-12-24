// Cava Cellar Town entrypoint for the make.fun open world bounty.
// Stages the static game plus screenshots into the output directory and
// asks the vendored make.fun library to build dossier.json from them.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
for (const part of ['game', 'screenshots']) {
  const from = join(here, part);
  if (existsSync(from)) cpSync(from, join(out, part), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Cava Cellar Town dossier ready in', out);
} catch (error) {
  if (error instanceof DossierError) {
    console.error('dossier refused:', error.message);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
