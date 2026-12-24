// Night falls on Cava Sake Town and the lanterns come on.
// Wander the little open world, gather five glowing cups,
// then meet Cava at the festival gate for confetti.
// This file stages the game for the make.fun dossier.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(destination, { recursive: true });

for (const name of ['game', 'screenshots']) {
  const origin = join(here, name);
  if (existsSync(origin)) {
    cpSync(origin, join(destination, name), { recursive: true });
  }
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const text = buildDossier(destination, caps);
  writeFileSync(join(destination, 'dossier.json'), text);
  console.log('festival dossier ready:', destination);
} catch (problem) {
  if (problem instanceof DossierError) {
    console.error('could not build dossier:', problem.message);
    process.exitCode = 1;
  } else {
    throw problem;
  }
}
