// build-site.ts — LE SITE EN LIGNE : la V2 à la racine de docs.lepasoft.com, la V1 sous /v1/.
//
//   npm run build:site      écrit docs-v2/.vitepress/dist, le dossier que le workflow de déploiement publie
//
// Trois temps :
// 1. la V2, construite comme `npm run build` ;
// 2. la V1, construite depuis docs/ SANS toucher à ses sources : sa config lit déjà sa base dans
//    DOCS_BASE, et `--outDir` la dépose dans dist/v1 ;
// 3. les retouches qui font de la V1 une archive :
//    - chaque page V1 porte `noindex` et perd canonical, hreflang, og:url et JSON-LD, qui désignaient la
//      racine, devenue la V2. Son sitemap, son robots.txt et son CNAME ne sont pas publiés ;
//    - un bouton fixe, dans la langue de la page, mène à la page V2 du même sujet ;
//    - chaque ancienne adresse V1 que la V2 n'occupe pas devient une redirection vers la page V2 du même
//      sujet (`v1` et `v1Also` de structure.json). Les liens déjà publiés et le référencement acquis
//      passent ainsi à la V2 au lieu de finir sur une page 404.

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'docs-v2', '.vitepress', 'dist');
const V1_DIST = path.join(DIST, 'v1');
const V1_SOURCES = path.join(ROOT, 'docs');
const VITEPRESS = path.join(ROOT, 'node_modules', 'vitepress', 'bin', 'vitepress.js');

interface Structure {
  product: { siteUrl: string };
  langs: { code: string }[];
  sections: { id: string; pages: { slug: string; v1?: string; v1Also?: string[] }[] }[];
}
const structure = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'docs-v2', '.vitepress', 'data', 'structure.json'), 'utf8'),
) as Structure;
const SITE_URL = structure.product.siteUrl.replace(/\/$/, '');

/** Ancienne page V1 (`interface/tree-view`) → page V2 du même sujet (`writing/keys-tree`). */
const v2PathByV1Path = new Map<string, string>();
for (const section of structure.sections) {
  for (const page of section.pages) {
    for (const v1Path of [page.v1, ...(page.v1Also ?? [])]) {
      if (v1Path !== undefined) v2PathByV1Path.set(v1Path, `${section.id}/${page.slug}`);
    }
  }
}

/** Le bouton de la V1, dans la langue de la page. La flèche suit le sens de lecture. */
const BACK_TO_V2: Record<string, string> = {
  fr: 'Documentation de LSDE 1 · Voir LSDE 2 →',
  en: 'LSDE 1 documentation · See LSDE 2 →',
  es: 'Documentación de LSDE 1 · Ver LSDE 2 →',
  pl: 'Dokumentacja LSDE 1 · Zobacz LSDE 2 →',
  zh: 'LSDE 1 文档 · 查看 LSDE 2 →',
  ja: 'LSDE 1 のドキュメント · LSDE 2 を見る →',
  ko: 'LSDE 1 문서 · LSDE 2 보기 →',
  ru: 'Документация LSDE 1 · Перейти к LSDE 2 →',
  hi: 'LSDE 1 डॉक्यूमेंटेशन · LSDE 2 देखें →',
  ar: 'توثيق LSDE 1 · الانتقال إلى LSDE 2 ←',
};

function build(args: string[], env: Record<string, string> = {}): void {
  const result = spawnSync(process.execPath, [VITEPRESS, 'build', ...args], {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, ...env },
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

function htmlFilesUnder(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
    .map((entry) => path.join(entry.parentPath, entry.name));
}

/** `/v1/fr/interface/tree-view` → `/fr/writing/keys-tree` ; sans équivalent, l'accueil V2 de la langue. */
function v2RouteOf(v1Route: string): string {
  const [lang = '', ...rest] = v1Route.replace(/^\/v1\//, '').replace(/\.html$/, '').split('/').filter(Boolean);
  if (!structure.langs.some((l) => l.code === lang)) return '/';
  const v2Path = v2PathByV1Path.get(rest.join('/'));
  return v2Path === undefined ? `/${lang}/` : `/${lang}/${v2Path}`;
}

const escapeHtml = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Le bouton recalcule sa cible à chaque survol : la V1 navigue sans recharger la page, donc l'adresse
// écrite au build ne vaut que pour la page d'arrivée.
const BACK_TO_V2_SCRIPT = `(()=>{var m=${JSON.stringify(Object.fromEntries(v2PathByV1Path))},t=${JSON.stringify(BACK_TO_V2)},a=document.getElementById('lsde-v1-banner');if(!a)return;function u(){var p=location.pathname.replace(/^\\/v1\\//,'').replace(/\\.html$/,'').split('/').filter(Boolean),l=p.shift()||'';if(!t[l]){a.href='/';return}var v=m[p.join('/')];a.href=v?'/'+l+'/'+v:'/'+l+'/';a.textContent=t[l];a.dir=l==='ar'?'rtl':'ltr'}u();a.addEventListener('pointerenter',u);a.addEventListener('focus',u)})();`;

const BACK_TO_V2_STYLE =
  '#lsde-v1-banner{position:fixed;inset-block-end:16px;inset-inline-end:16px;z-index:100;padding:8px 14px;' +
  'font:600 13px/1.4 system-ui,sans-serif;color:#fff;background:#e0517e;text-decoration:none;' +
  'box-shadow:0 2px 10px rgba(0,0,0,.45)}#lsde-v1-banner:hover{background:#c43e69}';

// ── 1 et 2 : les deux constructions ───────────────────────────────────────────────────────────────
build(['docs-v2']);
build(['docs', '--outDir', V1_DIST], { DOCS_BASE: '/v1/' });

// ── 3a : la V1 devient une archive non indexée ────────────────────────────────────────────────────
for (const unpublished of ['sitemap.xml', 'robots.txt', 'CNAME']) {
  fs.rmSync(path.join(V1_DIST, unpublished), { force: true });
}
let archived = 0;
for (const file of htmlFilesUnder(V1_DIST)) {
  const route = '/' + path.relative(DIST, file).split(path.sep).join('/');
  const lang = route.split('/')[2] ?? '';
  const label = BACK_TO_V2[lang] ?? BACK_TO_V2.en!;
  const html = fs.readFileSync(file, 'utf8')
    .replace(/<link rel="canonical"[^>]*>/g, '')
    .replace(/<link rel="alternate"[^>]*hreflang[^>]*>/g, '')
    .replace(/<meta property="og:url"[^>]*>/g, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
    .replace('<head>', '<head><meta name="robots" content="noindex, follow">')
    .replace(
      '</body>',
      `<a id="lsde-v1-banner" href="${v2RouteOf(route)}"${lang === 'ar' ? ' dir="rtl"' : ''}>${escapeHtml(label)}</a>` +
        `<style>${BACK_TO_V2_STYLE}</style><script>${BACK_TO_V2_SCRIPT}</script></body>`,
    );
  fs.writeFileSync(file, html);
  archived++;
}

// ── 3b : les anciennes adresses V1 redirigent vers la V2 ──────────────────────────────────────────
let redirected = 0;
for (const lang of structure.langs.map((l) => l.code)) {
  const langDir = path.join(V1_SOURCES, lang);
  if (!fs.existsSync(langDir)) continue;
  for (const entry of fs.readdirSync(langDir, { withFileTypes: true, recursive: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md') || entry.name === 'index.md') continue;
    const v1Path = path.relative(langDir, path.join(entry.parentPath, entry.name)).split(path.sep).join('/').replace(/\.md$/, '');
    const oldFile = path.join(DIST, lang, ...v1Path.split('/')) + '.html';
    if (fs.existsSync(oldFile)) continue; // la V2 a une page à la même adresse : elle la remplace
    const v2Path = v2PathByV1Path.get(v1Path);
    const target = v2Path !== undefined && fs.existsSync(path.join(DIST, lang, ...v2Path.split('/')) + '.html')
      ? `/${lang}/${v2Path}`
      : `/v1/${lang}/${v1Path}`;
    fs.mkdirSync(path.dirname(oldFile), { recursive: true });
    fs.writeFileSync(
      oldFile,
      `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>LSDE</title>` +
        `<link rel="canonical" href="${SITE_URL}${target}"><meta http-equiv="refresh" content="0; url=${target}">` +
        `<script>location.replace(${JSON.stringify(target)}+location.search+location.hash)</script></head>` +
        `<body><a href="${target}">${SITE_URL}${target}</a></body></html>\n`,
    );
    redirected++;
  }
}

console.log(`\nbuild-site : V2 à la racine, V1 sous /v1/ (${archived} page(s) en noindex), ${redirected} ancienne(s) adresse(s) redirigée(s).`);
