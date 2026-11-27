// review.ts — LA RÉVISION AUTOMATIQUE D'UNE PAGE DE LA V2, avant de la rendre (REDACTION.md § 6).
//
//   npm run review                          toutes les pages écrites, en français
//   npm run review -- keys-tree             les pages dont le slug contient « keys-tree »
//   npm run review -- --lang=en [filtre]    les pages d'une autre langue
//
// Une page traduite se vérifie contre le dictionnaire de LSDE de SA langue. LSDE n'existe pas dans
// toutes les langues de la documentation (hindi, arabe) : ces pages citent alors les libellés anglais,
// ceux que le lecteur voit à l'écran. Les règles de style propres au français (glossaire, remplissage,
// antithèse) ne s'appliquent qu'au français ; la longueur des phrases ne se compte pas en chinois ni en
// japonais, qui n'ont pas d'espaces entre les mots.
//
// Ce qu'elle refuse (ERREUR) : un libellé d'interface que LSDE n'affiche nulle part, un mot interdit
// par le glossaire, un mot de la démo, une capture inconnue, une légende de zones qui ne compte pas les
// zones, des numéros qui se chevauchent, un frontmatter incomplet.
// Ce qu'elle signale (AVERTISSEMENT) : phrase trop longue, paragraphe trop long, remplissage, tiret
// cadratin, antithèse, légende maigre, zone jamais citée. Les deux bloquent : une page se rend à zéro.
//
// Elle ne remplace pas la relecture : elle la rend rapide, en montrant où regarder.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEMO_WORDS } from '../shots/demo.ts';
import { layoutBadges } from '../docs-v2/.vitepress/theme/badgeLayout.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = path.join(ROOT, 'docs-v2');
const LOCALES = path.resolve(ROOT, '../LSDE2/src/locales');
const LANG = process.argv.find((arg) => arg.startsWith('--lang='))?.slice('--lang='.length) ?? 'fr';
/** Les langues sans espaces entre les mots : ni phrase ni paragraphe ne s'y comptent en mots. */
const UNSPACED = new Set(['zh', 'ja']);

const MAX_SENTENCE_WORDS = 25;
const MAX_PARAGRAPH_SENTENCES = 3;
const MAX_DESCRIPTION = 155;
/** Largeur de la colonne de texte du site, et part maximale d'une image dans un côte à côte. */
const CONTENT_WIDTH = 688;
const SIDE_MEDIA_SHARE = 0.46;

interface Finding {
  line: number;
  message: string;
}

// ─────────────────────────────────────────────── les dictionnaires de LSDE

/** `{ "panel": { "keysTree": { "title": "…" } } }` → `panel.keysTree.title` → « … ». */
function flatten(value: unknown, prefix = '', out = new Map<string, string>()): Map<string, string> {
  if (typeof value === 'string') out.set(prefix, value);
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) flatten(child, prefix ? `${prefix}.${key}` : key, out);
  }
  return out;
}

const dictionary = (lang: string): Map<string, string> =>
  flatten(JSON.parse(fs.readFileSync(path.join(LOCALES, `${lang}.json`), 'utf8')));

/** Les espaces insécables (fine et normale), écrits par leur code : jamais en caractère brut dans ce fichier. */
const NARROW_SPACES = new RegExp(`[${String.fromCharCode(0xa0)}${String.fromCharCode(0x202f)}]`, 'g');

const normalize = (text: string): string =>
  text.replace(/[’‘]/g, "'").replace(NARROW_SPACES, ' ').replace(/\.\.\./g, '…').replace(/\s+/g, ' ').trim().toLowerCase();

/**
 * LE TEXTE D'UN `<Ui>` EST-IL CELUI DE SA CLÉ ? Le libellé entier, ou le début d'une infobulle
 * (avant « — » ou « : »). Un `{nombre}` de la valeur accepte n'importe quel mot (« Créer 4 clés »).
 * On compare à LA clé citée, jamais à tout le dictionnaire : un mot qui existe ailleurs dans LSDE ne
 * prouve pas que CE bouton le porte (« Replier » passait ainsi pour un libellé).
 */
function labelMatches(label: string, value: string): boolean {
  const wanted = normalize(label);
  // Le deux-points se découpe après normalisation : « Actif : » porte souvent une insécable, et
  // l'anglais n'a pas d'espace avant (« Active: »).
  const flat = value.replace(NARROW_SPACES, ' ');
  // Le chinois et le japonais coupent aux séparateurs pleine chasse : « ： », « （ », « —— ».
  // Le japonais colle aussi « : » et « ( » au mot qui précède : « 有効:… », « 前の一致(Enter) ».
  const pieces = [value, flat.split(' — ')[0]!, flat.split(/ ?: /)[0]!, flat.split(' (')[0]!, flat.split('：')[0]!, flat.split('（')[0]!, flat.split('——')[0]!, flat.split(':')[0]!, flat.split('(')[0]!];
  return pieces.some((piece) => {
    const key = normalize(piece);
    if (!/\{[^}]+\}/.test(key)) return key === wanted;
    const escaped = key.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\\?\{[^}]+\\?\}/g, '.+');
    return new RegExp(`^${escaped}$`).test(wanted);
  });
}

/**
 * LES CARACTÈRES QU'ON NE VOIT PAS : contrôle, espaces insécables, largeur nulle, accents combinants
 * isolés. L'outil d'écriture de Claude en a déjà collé à la place d'un échappement `\u…` ; ils
 * passent toutes les relectures à l'œil. Plages écrites en nombres, pour que ce fichier n'en
 * contienne aucun lui-même.
 */
const INVISIBLE = new RegExp(
  `[${[[0x0, 0x8], [0xb, 0xc], [0xe, 0x1f], [0x7f, 0x7f], [0xa0, 0xa0], [0x300, 0x36f], [0x200b, 0x200f], [0x202f, 0x202f], [0xfeff, 0xfeff]]
    .map(([from, to]) => `${String.fromCharCode(from!)}-${String.fromCharCode(to!)}`)
    .join('')}]`,
  'u',
);

function invisibleCharacters(file: string): Finding[] {
  return fs.readFileSync(file, 'utf8').split(/\r?\n/).flatMap((line, index) => {
    const found = line.match(INVISIBLE);
    return found ? [{ line: index + 1, message: `caractère invisible U+${found[0].codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0')}` }] : [];
  });
}

// ─────────────────────────────────────────────── la page

interface ShotRecord {
  width: number;
  height: number;
  zones: { x: number; y: number; w: number; h: number; label?: string }[];
}

const shots = JSON.parse(fs.readFileSync(path.join(DOCS, '.vitepress/data/shots.json'), 'utf8')) as Record<string, ShotRecord>;
const en = dictionary('en');
/** Le dictionnaire des libellés de la page : celui de sa langue si LSDE la parle, sinon l'anglais. */
const pageDictionary = fs.existsSync(path.join(LOCALES, `${LANG}.json`)) ? dictionary(LANG) : en;

const GLOSSARY: { pattern: RegExp; use: string }[] = [
  { pattern: /(?<!au )\bfils?\b/i, use: '« connexion »' },
  { pattern: /\bIA\b/, use: '« LLM » (ou le libellé exact dans un <Ui>)' },
  { pattern: /\bnamespaces?\b/i, use: '« espace de noms »' },
  { pattern: /\bn(?:œ|oe)uds?\b/i, use: '« bloc »' },
];

const FILLERS = [
  'il est important', 'il faut noter', 'notez que', "n'hésitez pas", 'en effet', 'ainsi,', 'tout simplement',
  'simplement', 'facilement', 'puissant', 'intuitif', 'idéal', 'parfaitement', 'véritable', 'en quelques clics',
  'comme vous pouvez le voir', "en d'autres termes", 'il suffit de', 'vous pouvez maintenant', 'grâce à',
];

/** Le texte lisible d'une ligne : sans code, sans balises, sans cibles de liens. `keepLabels` garde le texte des <Ui>. */
function proseOf(line: string, keepLabels: boolean): string {
  return line
    .replace(/`[^`]*`/g, ' ')
    .replace(/<Ui\b[^>]*>(.*?)<\/Ui>/g, keepLabels ? '$1' : ' ')
    .replace(/<kbd>(.*?)<\/kbd>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/\{#[^}]*\}/g, '')
    .replace(/[*_[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Les abréviations dont le point ne termine pas une phrase (« См. [Локализация] », « np. »). */
const ABBREVIATION = /(^|\s)(См|см|т\.\s?е|т\.\s?д|e\.g|i\.e|np|zob|p\.\s?ej)\./gu;

const sentencesOf = (text: string): string[] =>
  (UNSPACED.has(LANG) ? text.split(/(?<=[。！？])/u) : text.replace(ABBREVIATION, '$1$2').split(/(?<=[.!?।؟])\s+(?=[\p{Lu}\p{Lo}«¿¡0-9])/u))
    .map((s) => s.trim())
    .filter((s) => /[\p{L}]/u.test(s));
const wordsOf = (text: string): number => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const attr = (tag: string, name: string): string | undefined => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];

function review(file: string): { errors: Finding[]; warnings: Finding[]; isStub: boolean } {
  const source = fs.readFileSync(file, 'utf8');
  const lines = source.split(/\r?\n/);
  const errors: Finding[] = [...invisibleCharacters(file)];
  const warnings: Finding[] = [];
  const isStub = source.includes('::: info Page à écrire');

  // ── frontmatter
  const front = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const description = front.match(/^description:\s*"(.*)"\s*$/m)?.[1] ?? '';
  if (!/^title:\s*".+"/m.test(front)) errors.push({ line: 1, message: 'frontmatter : `title` manquant' });
  if (!description) errors.push({ line: 1, message: 'frontmatter : `description` manquante' });
  else if (description.length > MAX_DESCRIPTION) errors.push({ line: 1, message: `description de ${description.length} caractères (≤ ${MAX_DESCRIPTION})` });
  if (isStub) return { errors, warnings, isStub };
  if (!/^verified:\s*\S+/m.test(front)) errors.push({ line: 1, message: 'frontmatter : `verified: <version de LSDE>` manquant' });

  const frontEnd = source.startsWith('---') ? lines.indexOf('---', 1) + 1 : 0;
  let inFence = false;
  let sideWidth: number | null = null;
  let legendFor: string | null = null;
  let legendItems = 0;
  let legendLine = 0;
  const citedZones = new Map<string, Set<string>>();
  const cite = (shot: string, label: string) => {
    if (!citedZones.has(shot)) citedZones.set(shot, new Set());
    citedZones.get(shot)!.add(label);
  };
  let paragraph: { start: number; text: string } | null = null;

  const closeParagraph = () => {
    if (paragraph && !UNSPACED.has(LANG) && sentencesOf(paragraph.text).length > MAX_PARAGRAPH_SENTENCES) {
      warnings.push({ line: paragraph.start, message: `paragraphe de ${sentencesOf(paragraph.text).length} phrases (≤ ${MAX_PARAGRAPH_SENTENCES})` });
    }
    paragraph = null;
  };

  for (let index = frontEnd; index < lines.length; index++) {
    const raw = lines[index]!;
    const n = index + 1;
    if (/^\s*(```|~~~)/.test(raw)) {
      inFence = !inFence;
      closeParagraph();
      continue;
    }
    // Les mots de la démo sont refusés partout, exemples de code compris.
    const searchable = raw.replace(/\b(?:id|for)="[^"]*"/g, '');
    for (const word of DEMO_WORDS) {
      // Un nom propre (« Tomas ») se compare à la casse près : en minuscule, c'est un mot d'une autre
      // langue (« tomas », des prises en espagnol), pas le personnage de la démo.
      const flags = /^\p{Lu}/u.test(word) ? 'u' : 'iu';
      if (new RegExp(`(?<![\\p{L}])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, flags).test(searchable)) {
        errors.push({ line: n, message: `mot de la démo : « ${word} » — le texte doit valoir pour tout projet` });
      }
    }
    if (inFence) continue;

    // ── composants
    for (const match of raw.matchAll(/<Ui\b([^>]*)>(.*?)<\/Ui>/g)) {
      const label = match[2]!.replace(/<[^>]+>/g, '').trim();
      const key = attr(match[1]!, 'i18n');
      if (key === undefined) {
        errors.push({ line: n, message: `<Ui>${label}</Ui> sans i18n="<clé>" : libellé non prouvé` });
        continue;
      }
      const pageValue = pageDictionary.get(key);
      if (pageValue === undefined) errors.push({ line: n, message: `clé inconnue de LSDE : ${key}` });
      else if (!labelMatches(label, pageValue)) errors.push({ line: n, message: `« ${label} » n'est pas le libellé de ${key} : « ${pageValue} »` });
      const english = attr(match[1]!, 'en');
      const enValue = en.get(key);
      // Une page dont les libellés SONT l'anglais ne le répète pas en retrait.
      if (english !== undefined && pageDictionary === en) warnings.push({ line: n, message: `en="${english}" répète le libellé : à retirer sur une page en anglais` });
      if (english !== undefined && enValue !== undefined && !labelMatches(english, enValue)) {
        errors.push({ line: n, message: `en="${english}" n'est pas l'anglais de ${key} : « ${enValue} »` });
      }
      // Une variable du dictionnaire ({words}, {count}) ne s'affiche jamais telle quelle : le lecteur
      // voit des accolades que l'écran ne montre pas. On cite le libellé jusqu'à la variable.
      if (/\{\w+\}/.test(label) || (english !== undefined && /\{\w+\}/.test(english))) {
        errors.push({ line: n, message: `variable brute dans le libellé de ${key} : couper avant « ( » ou « {…} »` });
      }
    }
    const side = raw.match(/<SideBySide\b[^>]*>/);
    if (side) {
      const width = Number((attr(side[0], 'width') ?? '320px').replace('px', ''));
      sideWidth = Math.min(width, CONTENT_WIDTH * SIDE_MEDIA_SHARE);
    }
    if (/<\/SideBySide>/.test(raw)) sideWidth = null;
    for (const match of raw.matchAll(/<DocShot\b[^>]*\/>/g)) {
      const tag = match[0];
      const id = attr(tag, 'id') ?? '';
      const record = shots[id];
      if (!record) {
        errors.push({ line: n, message: `capture inconnue : ${id} (npm run shots)` });
        continue;
      }
      const caption = attr(tag, 'caption');
      if (!caption && !attr(tag, 'alt')) errors.push({ line: n, message: `capture ${id} sans légende ni alt` });
      if (caption !== undefined && wordsOf(caption) < 5) warnings.push({ line: n, message: `légende maigre (« ${caption} ») : informe-t-elle ? sinon la retirer` });
      if (LANG === 'fr' && caption !== undefined && /\bsurvol/i.test(caption)) warnings.push({ line: n, message: 'légende qui explique le site au lieu de LSDE' });
      const shown = Math.min(Number((attr(tag, 'width') ?? '').replace('px', '')) || Number.POSITIVE_INFINITY, sideWidth ?? CONTENT_WIDTH, record.width);
      const crowded = layoutBadges(record.zones, shown, (shown * record.height) / record.width).filter((b) => b.isCrowded);
      if (crowded.length > 0) errors.push({ line: n, message: `${id} : numéros qui se chevauchent à ${Math.round(shown)} px (${crowded.map((b) => b.label).join(', ')})` });
    }
    for (const match of raw.matchAll(/<Zone\b[^>]*\/>/g)) {
      const shot = attr(match[0], 'for') ?? '';
      const label = attr(match[0], 'n') ?? '';
      if (!shots[shot]?.zones.some((z) => z.label === label)) errors.push({ line: n, message: `zone inconnue : ${shot} n° ${label}` });
      else cite(shot, label);
    }
    const legendOpen = raw.match(/<ShotLegend\b[^>]*>/);
    if (legendOpen) {
      legendFor = attr(legendOpen[0], 'for') ?? '';
      legendItems = 0;
      legendLine = n;
    }
    if (legendFor !== null && /^\d+\.\s/.test(raw)) legendItems++;
    if (legendFor !== null && /<\/ShotLegend>/.test(raw)) {
      const labels = (shots[legendFor]?.zones ?? []).filter((z) => z.label).map((z) => z.label!);
      if (legendItems !== labels.length) errors.push({ line: legendLine, message: `légende de ${legendFor} : ${legendItems} lignes pour ${labels.length} zones numérotées` });
      for (const label of labels) cite(legendFor, label);
      legendFor = null;
    }

    // ── texte
    const isStructural = /^\s*($|#|:::|\||<\/?(SideBySide|Steps|ShotLegend|template|DocShot|PageCards)\b)/.test(raw);
    const prose = proseOf(raw.replace(/^\s*(?:[-*]|\d+\.)\s+/, ''), true);
    const bare = proseOf(raw, false);
    if (LANG === 'fr') for (const rule of GLOSSARY) if (rule.pattern.test(bare)) errors.push({ line: n, message: `glossaire : « ${bare.match(rule.pattern)![0]} » → ${rule.use}` });
    if (/^\s*#/.test(raw) || !prose) {
      closeParagraph();
      continue;
    }
    const lower = normalize(prose);
    if (LANG === 'fr') for (const filler of FILLERS) if (lower.includes(filler)) warnings.push({ line: n, message: `remplissage : « ${filler} »` });
    if (/—/.test(bare)) warnings.push({ line: n, message: 'tiret cadratin dans une phrase' });
    if (LANG === 'fr' && /n'est pas [^.]{1,60}, c'est\b/i.test(lower)) warnings.push({ line: n, message: 'antithèse « ce n’est pas X, c’est Y »' });
    for (const sentence of UNSPACED.has(LANG) ? [] : sentencesOf(prose)) {
      const count = wordsOf(sentence);
      if (count > MAX_SENTENCE_WORDS) warnings.push({ line: n, message: `phrase de ${count} mots (≤ ${MAX_SENTENCE_WORDS}) : « ${sentence.slice(0, 60)}… »` });
    }
    // Un paragraphe : des lignes de texte qui se suivent. Une puce ou une ligne de tableau en démarre un nouveau.
    if (isStructural || /^\s*(?:[-*]|\d+\.)\s/.test(raw)) {
      closeParagraph();
      if (!isStructural) paragraph = { start: n, text: prose };
      continue;
    }
    if (paragraph) paragraph.text += ` ${prose}`;
    else paragraph = { start: n, text: prose };
  }
  closeParagraph();

  // ── zones jamais citées
  for (const match of source.matchAll(/<DocShot\b[^>]*\bid="([^"]+)"[^>]*\/>/g)) {
    const id = match[1]!;
    for (const zone of shots[id]?.zones ?? []) {
      if (zone.label && !citedZones.get(id)?.has(zone.label)) {
        warnings.push({ line: source.slice(0, match.index).split('\n').length, message: `${id} : zone n° ${zone.label} jamais citée (ni légende ni <Zone>)` });
      }
    }
  }
  return { errors, warnings, isStub };
}

// ─────────────────────────────────────────────── commande

function markdownFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? markdownFiles(full) : entry.name.endsWith('.md') && entry.name !== 'index.md' ? [full] : [];
  });
}

const filter = process.argv.slice(2).find((arg) => !arg.startsWith('--'));
const files = markdownFiles(path.join(DOCS, LANG)).filter((file) => filter === undefined || file.includes(filter));
let errorCount = 0;
let warningCount = 0;
let stubs = 0;
for (const file of files) {
  const { errors, warnings, isStub } = review(file);
  if (isStub) stubs++;
  if (errors.length + warnings.length === 0) continue;
  console.log(`\n${path.relative(ROOT, file).replace(/\\/g, '/')}`);
  for (const f of errors.sort((a, b) => a.line - b.line)) console.log(`  ✗ ${String(f.line).padStart(4)}  ${f.message}`);
  for (const f of warnings.sort((a, b) => a.line - b.line)) console.log(`  ! ${String(f.line).padStart(4)}  ${f.message}`);
  errorCount += errors.length;
  warningCount += warnings.length;
}
// L'outillage lui-même : ses fichiers ne doivent pas non plus cacher de caractère invisible.
const toolingDirs = ['shots', 'shots/pages', 'tools', 'docs-v2/.vitepress', 'docs-v2/.vitepress/theme', 'docs-v2/.vitepress/theme/components'];
for (const dir of toolingDirs) {
  for (const name of fs.readdirSync(path.join(ROOT, dir))) {
    if (!/\.(ts|vue|css)$/.test(name)) continue;
    const findings = invisibleCharacters(path.join(ROOT, dir, name));
    for (const f of findings) console.log(`  ✗ ${dir}/${name}:${f.line}  ${f.message}`);
    errorCount += findings.length;
  }
}
console.log(`\n${files.length - stubs} page(s) écrite(s) relue(s), ${stubs} à écrire · ${errorCount} erreur(s), ${warningCount} avertissement(s)`);
process.exit(errorCount + warningCount > 0 ? 1 : 0);
