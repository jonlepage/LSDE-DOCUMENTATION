// icons.ts — LES PICTOS DE LSDE DANS LA DOCUMENTATION, tirés de son propre catalogue.
//
//   npm run icons
//
// Un tracé ne s'écrit qu'à un endroit, `LSDE2/src/ui/theme/icons.const.ts` : la documentation ne
// redessine rien, elle importe. Ce script relève les pictos que les pages citent
// (`<Icon name="FILTER" />` ou `<Ui icon="FILTER">` pour `ICON_FILTER`) et n'exporte que ceux-là dans
// `docs-v2/.vitepress/data/icons.json`, que le composant Icon lit. Un nom inconnu du catalogue arrête
// le script : le picto qu'une page croit montrer doit exister dans le logiciel.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as catalog from '../../LSDE2/src/ui/theme/icons.const.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = path.join(ROOT, 'docs-v2');
const OUTPUT = path.join(DOCS, '.vitepress/data/icons.json');
/** `<Icon name="FILTER" />` et `<Ui icon="FILTER">…</Ui>`. */
const CITATION = /<(?:Icon|Ui)\b[^>]*?\b(?:name|icon)="([A-Z0-9_]+)"/g;

function markdownFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith('.') || entry.name === 'public') return [];
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? markdownFiles(full) : entry.name.endsWith('.md') ? [full] : [];
  });
}

const cited = new Set<string>();
for (const file of markdownFiles(DOCS)) {
  for (const match of fs.readFileSync(file, 'utf8').matchAll(CITATION)) cited.add(match[1]!);
}

const exports = catalog as Record<string, unknown>;
const icons: Record<string, readonly string[]> = {};
const unknown: string[] = [];
for (const name of [...cited].sort()) {
  const paths = exports[`ICON_${name}`];
  // Le catalogue écrit un picto d'un seul tracé comme une chaîne, les autres comme une liste.
  if (typeof paths === 'string') icons[name] = [paths];
  else if (Array.isArray(paths) && paths.every((d) => typeof d === 'string')) icons[name] = paths as string[];
  else unknown.push(name);
}
if (unknown.length > 0) {
  console.error(`Pictos cités mais absents du catalogue de LSDE (ICON_…) : ${unknown.join(', ')}`);
  process.exit(1);
}
fs.writeFileSync(OUTPUT, `${JSON.stringify(icons, null, 2)}\n`);
console.log(`✓ ${Object.keys(icons).length} picto(s) exporté(s) : ${Object.keys(icons).join(', ')}`);
