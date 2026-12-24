// Cava Sake Town, an open world night stroll through a lantern lit sake town.
// This entrypoint copies the playable game and its screenshots into the
// output folder, then builds the make.fun dossier beside them.
// Try it locally with MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(output, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  const source = join(root, folder);
  if (existsSync(source)) {
    cpSync(source, join(output, folder), { recursive: true });
  }
}

const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(output, limits);
  writeFileSync(join(output, 'dossier.json'), dossier);
  console.log('Cava Sake Town dossier written to', output);
} catch (error) {
  if (error instanceof DossierError) {
    console.error('dossier problem:', error.message);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
