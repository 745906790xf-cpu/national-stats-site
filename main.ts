// China by Numbers — hand-in program (Node 22, standard library only).
//
// The site itself is the static app/ folder next to this file: plain HTML, CSS
// and JavaScript that a browser opens at app/index.html with no build step and
// no network request. This program's whole job is the hand-in: copy app/ and
// screenshots/ into the output directory and write dossier.json there with the
// vendored make.fun library, exactly the bytes the scorer rebuilds and
// compares. vendor/makefun-frontend.ts is the kit's file and stays untouched.
//
// Run it the way the kit describes:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader's container.

import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own limits, passed to the library so a hand-in that the scorer
// would refuse is refused here first: at most 4 screenshots of 256 KiB each,
// at most 993 entries and 16 MiB under app/, dossier text capped at 160 KiB.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree(join(repoRoot, 'app'), join(outputDir, 'app'));

const shotsDir = join(repoRoot, 'screenshots');
if (existsSync(shotsDir)) {
  // Hand in at most the gate's screenshot cap, the first image files by
  // name. Copying the folder wholesale would let one stray extra capture
  // sitting in the repository (an old screenshot the upload never deleted)
  // push the hand-in past caps.screenshots.max, and buildDossier would
  // refuse the whole entry: the run must trim to the cap instead.
  const shots = readdirSync(shotsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(?:png|jpe?g)$/i.test(entry.name))
    .map((entry) => entry.name)
    .sort();
  if (shots.length > 0) {
    const shotsOut = join(outputDir, 'screenshots');
    mkdirSync(shotsOut, { recursive: true });
    for (const name of shots.slice(0, DOSSIER_LIMITS.screenshots.max)) {
      copyFileSync(join(shotsDir, name), join(shotsOut, name));
    }
  }
}

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, DOSSIER_LIMITS));
