// The Gilded Abyss — hand-in program (Node 22, standard library only).
//
// My game lives beside this file: game/index.html is a single self-contained
// canvas deckbuilder (no network, no build step), screenshots/ holds four
// real renders of it, and vendor/makefun-game.ts is the kit library, copied
// unchanged. This program's whole job is to stage that entry for the grader:
// copy game/ and screenshots/ into the output directory, then ask the kit
// library to write dossier.json from exactly what was copied, so the dossier
// the judge reads always matches the files that were handed in.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output, e.g.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The output directory itself is a mount point in the grader: I only ever
// clear what is inside it, never the directory itself.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

// Resolve the repository from this file's own location. The grader runs
// `node /bot/main.ts` with cwd=/, so the working directory means nothing.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps, mirrored so a local run refuses exactly what the gate
// would refuse: at most 4 screenshots of 256 KiB, a game tree of at most
// 993 entries / 48 MiB, paths up to 1000 bytes, dossier text up to 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function clearInside(dir: string): void {
  // Empty a directory without touching the directory itself: /output is a
  // mount point, and removing or recreating it fails in the grader.
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

// Preflight, so a broken tree fails loudly here instead of silently staging
// an entry the gate would reject: the game entry point must exist, and the
// screenshot folder must hold the 3–4 renders the rules ask for.
const indexHtml = join(repoRoot, 'game', 'index.html');
if (!existsSync(indexHtml)) {
  console.error(`missing game entry point: ${indexHtml}`);
  process.exit(1);
}
const shotNames = existsSync(join(repoRoot, 'screenshots'))
  ? readdirSync(join(repoRoot, 'screenshots')).filter((n) => /\.(png|jpe?g)$/i.test(n)).sort()
  : [];
if (shotNames.length < 3 || shotNames.length > 4) {
  console.error(`expected 3-4 screenshots, found ${shotNames.length}: ${shotNames.join(', ')}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
clearInside(outDir);

cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  const shots = readdirSync(join(outDir, 'screenshots')).length;
  console.log(`The Gilded Abyss staged: game/ + ${shots} screenshots + dossier.json (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
