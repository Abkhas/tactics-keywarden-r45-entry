// KEYWARDEN hand-in (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file to /output (or
// MAKEFUN_OUTPUT_DIR outside the grader) and writes a dossier.json
// describing the entry. The game is plain static files under game/:
// game/index.html opens offline in desktop Chrome, keyboard and
// mouse, no network request.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const screenshots = existsSync(join(out, 'screenshots'))
  ? readdirSync(join(out, 'screenshots')).sort()
  : [];

const dossier = {
  title:
    'KEYWARDEN load=weights: Mother Arch stomps arch 6+3=9>8, span drops 2, ' +
    'Bram takes 3x2+8=14 and 14HP dies unless brace, pull keystone or ' +
    'shift him; 7 courts/84 maps/21 classes/126 skills/252 stars',
  outline:
    'Turn-based tactics where arches bear the sum of weights standing ' +
    'on them. Over the printed load limit a span cracks and drops its ' +
    'full height; pulling the gold keystone drops it exactly one level, ' +
    'controlled. Collapse damage is 3x height plus rubble, shots gain ' +
    '+3 per level down, and fallen rubble becomes height-1 cover. ' +
    '7 courts, 84 maps, 21 classes, 126 skills, 63 relics, 15 bosses, ' +
    '25 terrains, 252 stars. No dice: every intent printed exact.',
  screenshots,
};

writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2));
console.log('KEYWARDEN dossier written to', join(out, 'dossier.json'));
