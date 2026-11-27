import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type DefaultTheme } from 'vitepress';
import postcssRTLCSS from 'postcss-rtlcss';
import structureJson from './data/structure.json';
import { LLM_ZIP, buildLlmZip, llmZipDevServer, type LlmSource } from './llm';

type Labels = Record<string, Record<string, string>>;

/**
 * Contrat du manifeste. Il est déclaré ici plutôt que déduit du JSON : l'inférence
 * fige le type au chargement, si bien qu'une clé ajoutée au fichier passe pour
 * inexistante tant que le serveur TypeScript de l'éditeur n'a pas redémarré.
 */
export interface DocPage {
  slug: string;
  /** Documents de LSDE2 (chemins depuis sa racine) dont la page tire son contenu. Jamais rendu. */
  sources?: string[];
  /** Page de la V1 (dossier `docs/`) qui traitait le même sujet, gardée comme référence. Jamais rendu. */
  v1?: string;
}

export interface DocSection {
  id: string;
  icon: string;
  /** Titre de la section dans la barre latérale, par code de langue. */
  labels: Record<string, string>;
  pages: DocPage[];
}

export interface DocStructure {
  product: {
    id: string;
    name: string;
    shortName: string;
    version: string;
    logo: string;
    siteUrl: string;
    /** `{lang}` est remplacé par la locale courante — voir siteLink(). */
    links: Record<'website' | 'download' | 'product' | 'discord' | 'github' | 'engine' | 'demo', string>;
  };
  defaultLang: string;
  langs: { code: string; label: string; dir: 'ltr' | 'rtl' }[];
  sections: DocSection[];
}

// Via `unknown` : le JSON est une donnée externe dont le contrat est DocStructure,
// et non le type que TypeScript a déduit du fichier au moment où il l'a lu.
const structure = structureJson as unknown as DocStructure;
const { product, langs, sections } = structure;
const DOCS_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Le `title` du frontmatter d'une page : son titre n'existe qu'à cet endroit. */
function frontmatterTitle(file: string): string | undefined {
  const block = fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
  return block?.match(/^title:\s*"(.*)"\s*$/m)?.[1]?.replaceAll('\\"', '"');
}

/**
 * Les libellés de la barre latérale, du fil d'Ariane et du zip pour LLM, par langue :
 * `<section>` → titre de la section, `<section>/<slug>` → titre de la page.
 * Lus au démarrage : un titre de page modifié apparaît au prochain lancement du serveur.
 */
const L: Labels = Object.fromEntries(
  langs.map(({ code }) => {
    const dict: Record<string, string> = {};
    for (const section of sections) {
      const label = section.labels[code];
      if (label) dict[section.id] = label;
      for (const { slug } of section.pages) {
        const file = path.join(DOCS_DIR, code, section.id, `${slug}.md`);
        const title = fs.existsSync(file) ? frontmatterTitle(file) : undefined;
        if (title) dict[`${section.id}/${slug}`] = title;
      }
    }
    return [code, dict];
  }),
);

const llmSource: LlmSource = { structure, labels: L, docsDir: DOCS_DIR };

/** Une page n'apparaît dans la sidebar que si son .md existe pour cette langue. */
const pageExists = (lang: string, section: string, slug: string) =>
  fs.existsSync(path.join(DOCS_DIR, lang, section, `${slug}.md`));

/** Sur GitHub Pages le site vit sous /<repo>/ ; en dev il vit à la racine */
const base = process.env.DOCS_BASE ?? '/';

// ─────────────────────────────────────────────────────── UI strings par langue

const UI = {
  fr: { search: 'Rechercher', menu: 'Menu', outline: 'Sur cette page', prev: 'Précédent', next: 'Suivant', lastUpdated: 'Dernière mise à jour', darkMode: 'Apparence', returnToTop: 'Retour en haut', lang: 'Langue', llm: 'Télécharger pour LLM', website: 'Site officiel' },
  en: { search: 'Search', menu: 'Menu', outline: 'On this page', prev: 'Previous', next: 'Next', lastUpdated: 'Last updated', darkMode: 'Appearance', returnToTop: 'Back to top', lang: 'Language', llm: 'Download for LLM', website: 'Website' },
  es: { search: 'Buscar', menu: 'Menú', outline: 'En esta página', prev: 'Anterior', next: 'Siguiente', lastUpdated: 'Última actualización', darkMode: 'Apariencia', returnToTop: 'Volver arriba', lang: 'Idioma', llm: 'Descargar para LLM', website: 'Sitio oficial' },
  pl: { search: 'Szukaj', menu: 'Menu', outline: 'Na tej stronie', prev: 'Poprzednia', next: 'Następna', lastUpdated: 'Ostatnia aktualizacja', darkMode: 'Wygląd', returnToTop: 'Do góry', lang: 'Język', llm: 'Pobierz dla LLM', website: 'Strona' },
  zh: { search: '搜索', menu: '菜单', outline: '本页目录', prev: '上一页', next: '下一页', lastUpdated: '最后更新', darkMode: '外观', returnToTop: '返回顶部', lang: '语言', llm: 'LLM 文档下载', website: '官网' },
  ja: { search: '検索', menu: 'メニュー', outline: 'このページの内容', prev: '前へ', next: '次へ', lastUpdated: '最終更新', darkMode: '外観', returnToTop: 'トップへ戻る', lang: '言語', llm: 'LLM用にダウンロード', website: '公式サイト' },
  ko: { search: '검색', menu: '메뉴', outline: '이 페이지에서', prev: '이전', next: '다음', lastUpdated: '마지막 업데이트', darkMode: '테마', returnToTop: '맨 위로', lang: '언어', llm: 'LLM용 다운로드', website: '공식 사이트' },
  hi: { search: 'खोजें', menu: 'मेन्यू', outline: 'इस पृष्ठ पर', prev: 'पिछला', next: 'अगला', lastUpdated: 'अंतिम अद्यतन', darkMode: 'दिखावट', returnToTop: 'ऊपर जाएँ', lang: 'भाषा', llm: 'LLM के लिए डाउनलोड', website: 'वेबसाइट' },
  ru: { search: 'Поиск', menu: 'Меню', outline: 'На этой странице', prev: 'Назад', next: 'Вперёд', lastUpdated: 'Обновлено', darkMode: 'Оформление', returnToTop: 'Наверх', lang: 'Язык', llm: 'Скачать для LLM', website: 'Сайт' },
  ar: { search: 'بحث', menu: 'القائمة', outline: 'في هذه الصفحة', prev: 'السابق', next: 'التالي', lastUpdated: 'آخر تحديث', darkMode: 'المظهر', returnToTop: 'العودة للأعلى', lang: 'اللغة', llm: 'تحميل لـ LLM', website: 'الموقع' },
} as const;

type LangCode = keyof typeof UI;
const ui = (lang: string) => UI[lang as LangCode] ?? UI.en;

// ────────────────────────────────────────────────────────────── construction

function sidebar(lang: string): DefaultTheme.SidebarItem[] {
  const dict = L[lang] ?? {};
  return sections
    .map((section) => ({
      text: dict[section.id] ?? section.id,
      items: section.pages
        .filter((page) => pageExists(lang, section.id, page.slug))
        .map((page) => ({
          text: dict[`${section.id}/${page.slug}`] ?? page.slug,
          link: `/${lang}/${section.id}/${page.slug}`,
        })),
    }))
    .filter((section) => section.items.length > 0);
}

/** Le site vitrine est multilingue : ses URL portent le préfixe de langue. */
const siteLink = (url: string, lang: string) => url.replace('{lang}', lang);

/** Lettres exposantes Unicode, pour les 15 lettres qu'utilisent nos codes ISO. */
const SUPERSCRIPT: Record<string, string> = {
  a: 'ᵃ', e: 'ᵉ', f: 'ᶠ', h: 'ʰ', i: 'ⁱ', j: 'ʲ', k: 'ᵏ', l: 'ˡ',
  n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', r: 'ʳ', s: 'ˢ', u: 'ᵘ', z: 'ᶻ',
};

const superscript = (code: string) =>
  [...code].map((c) => SUPERSCRIPT[c] ?? c).join('');

function nav(lang: string): DefaultTheme.NavItem[] {
  const t = ui(lang);
  const dict = L[lang] ?? {};
  const [first] = sections;
  return [
    { text: dict[first.id] ?? 'Guide', link: `/${lang}/${first.id}/${first.pages[0].slug}`, activeMatch: `/${lang}/${first.id}/` },
    { text: 'LSDEDE', link: product.links.engine },
    { text: t.website, link: siteLink(product.links.product, lang) },
    // VitePress n'ajoute `base` qu'aux liens de pages : un lien vers un fichier doit le porter.
    { text: t.llm, link: `${base}${lang}/${LLM_ZIP}` },
  ];
}

/** Traductions de la recherche locale (MiniSearch). */
function searchLocale(lang: string) {
  const t = ui(lang);
  return {
    translations: {
      button: { buttonText: t.search, buttonAriaLabel: t.search },
      modal: {
        displayDetails: t.outline,
        resetButtonTitle: t.search,
        noResultsText: '—',
        footer: { selectText: '↵', navigateText: '↑↓', closeText: 'esc' },
      },
    },
  };
}

const locales = Object.fromEntries(
  langs.map((l) => [
    l.code,
    {
      // Le code ISO en exposant : « Français ᶠʳ ». Il lève l'ambiguïté pour qui ne
      // lit pas l'alphabet d'une langue (中文, हिन्दी, العربية) et correspond au
      // préfixe d'URL. VitePress rend ce libellé en texte brut, sans balise : les
      // lettres exposantes Unicode sont donc le seul moyen d'obtenir un exposant.
      label: `${l.label} ${superscript(l.code)}`,
      lang: l.code,
      dir: l.dir as 'ltr' | 'rtl',
      // Pas de `link` : VitePress utilise alors `/<lang>/` (l'accueil) pour le logo,
      // et le sélecteur de langue conserve la page courante en changeant le préfixe.
      title: `${product.name} — Documentation`,
      themeConfig: {
        nav: nav(l.code),
        sidebar: { [`/${l.code}/`]: sidebar(l.code) },
        outline: { level: [2, 3] as [number, number], label: ui(l.code).outline },
        docFooter: { prev: ui(l.code).prev, next: ui(l.code).next },
        darkModeSwitchLabel: ui(l.code).darkMode,
        returnToTopLabel: ui(l.code).returnToTop,
        sidebarMenuLabel: ui(l.code).menu,
        langMenuLabel: ui(l.code).lang,
        lastUpdatedText: ui(l.code).lastUpdated,
      },
    },
  ]),
);

// ───────────────────────────────────────────────────────────────── vitepress

export default defineConfig({
  base,
  srcDir: '.',
  cleanUrls: true,
  lastUpdated: true,
  metaChunk: true,
  /** Sombre par défaut (identité produit), l'utilisateur peut basculer. */
  appearance: 'dark',
  /** sitemap.xml généré au build — à mettre à jour avec le vrai domaine. */
  sitemap: { hostname: product.siteUrl + '/' },

  // Documentation pour LLM : un zip par langue, écrit au build, construit à la demande en dev.
  vite: {
    plugins: [llmZipDevServer(llmSource)],
    // LE BUILD ÉCRIT DANS LE DOSSIER SURVEILLÉ (docs-v2/.vitepress/dist) : sans cette exclusion, un
    // `npm run build` lancé pendant `npm run dev` déclenche des dizaines de rechargements et fait
    // tomber le rechargement à chaud de Vite (« Cannot read properties of undefined (reading 'id') »).
    server: { watch: { ignored: ['**/.vitepress/dist/**', '**/.vitepress/cache/**'] } },
    // L'arabe se lit de droite à gauche : le thème de VitePress écrit ses styles en `left`/`right`,
    // et sa documentation demande un plugin RTL qui en produit le miroir sous `[dir="rtl"]`.
    // Les préfixes `:where()` gardent la spécificité d'origine, donc nos propres règles l'emportent.
    css: { postcss: { plugins: [postcssRTLCSS({ ltrPrefix: ':where([dir="ltr"])', rtlPrefix: ':where([dir="rtl"])' })] } },
  },
  buildEnd(site) {
    for (const { code } of langs) {
      fs.writeFileSync(path.join(site.outDir, code, LLM_ZIP), buildLlmZip(llmSource, code));
    }
  },

  title: `${product.name} Docs`,
  description: `Documentation officielle de ${product.name} (${product.shortName}) — édition, traduction et localisation de dialogues pour jeux et logiciels.`,

  head: [
    ['link', { rel: 'icon', href: `${base}brand/lsde-64x64.webp` }],
    ['meta', { name: 'theme-color', content: '#e0517e' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: `${product.name} Documentation` }],
    // Aperçu au partage (Discord, X, LinkedIn). Sans image, `summary_large_image`
    // ne produit qu'une vignette vide.
    ['meta', { property: 'og:image', content: `${product.siteUrl}/brand/og-banner.png` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: `${product.name} — Documentation` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${product.siteUrl}/brand/og-banner.png` }],
  ],

  /** hreflang + canonical + OG par page : le nerf du SEO multilingue. */
  transformPageData(pageData) {
    // `fr/index.md` -> `fr` ; `fr/features/voice.md` -> `fr/features/voice` ; `index.md` -> ``.
    const rel = pageData.relativePath.replace(/(^|\/)index\.md$/, '').replace(/\.md$/, '');
    const [lang, ...restParts] = rel.split('/').filter(Boolean);
    const rest = restParts.join('/');
    const isRoot = !lang;
    const canonical = `${product.siteUrl}/${rel}`.replace(/\/$/, '');

    pageData.frontmatter.head ??= [];
    // Le 3e élément porte le contenu de la balise (utilisé par les blocs JSON-LD).
    const head = pageData.frontmatter.head as (
      | [string, Record<string, string>]
      | [string, Record<string, string>, string]
    )[];

    // Les alternates couvrent AUSSI les accueils de langue (rest vide) et la racine :
    // ce sont les pages les plus demandées, elles ne peuvent pas rester sans hreflang.
    const suffix = rest ? `/${rest}` : '';
    for (const l of langs) {
      head.push(['link', {
        rel: 'alternate',
        hreflang: l.code,
        href: `${product.siteUrl}/${l.code}${suffix}`,
      }]);
    }
    head.push(['link', {
      rel: 'alternate',
      hreflang: 'x-default',
      href: `${product.siteUrl}/en${suffix}`,
    }]);
    head.push(['link', { rel: 'canonical', href: isRoot ? `${product.siteUrl}/` : canonical }]);

    const title = (pageData.frontmatter.title as string) ?? pageData.title;
    const desc = (pageData.frontmatter.description as string) ?? '';
    head.push(['meta', { property: 'og:url', content: isRoot ? `${product.siteUrl}/` : canonical }]);
    head.push(['meta', {
      property: 'og:title',
      content: rest ? `${title} · ${product.shortName}` : title,
    }]);
    if (desc) {
      head.push(['meta', { property: 'og:description', content: desc }]);
      head.push(['meta', { name: 'twitter:description', content: desc }]);
    }
    head.push(['meta', { name: 'twitter:title', content: title }]);
    head.push(['meta', { property: 'og:locale', content: lang ?? 'en' }]);

    // ── Données structurées ────────────────────────────────────────────────
    // Le fil d'Ariane fait afficher « LSDE › Interface › Blueprint » dans les
    // résultats de recherche au lieu de l'URL brute.
    const dict = L[lang] ?? {};
    const sectionId = restParts[0];
    const jsonLd: Record<string, unknown>[] = [];

    if (rest && sectionId) {
      const crumbs = [
        { name: product.shortName, item: `${product.siteUrl}/${lang}/` },
        { name: dict[sectionId] ?? sectionId, item: undefined },
        { name: title, item: canonical },
      ];
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.name,
          ...(c.item ? { item: c.item } : {}),
        })),
      });
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: title,
        ...(desc ? { description: desc } : {}),
        inLanguage: lang,
        url: canonical,
        isPartOf: { '@type': 'WebSite', name: `${product.name} Documentation`, url: `${product.siteUrl}/` },
        author: { '@type': 'Organization', name: 'LepaSoft', url: product.links.website.replace('{lang}', lang) },
        publisher: { '@type': 'Organization', name: 'LepaSoft' },
      });
    } else {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: `${product.name} Documentation`,
        alternateName: `${product.shortName} Docs`,
        url: isRoot ? `${product.siteUrl}/` : canonical,
        inLanguage: langs.map((l) => l.code),
        publisher: { '@type': 'Organization', name: 'LepaSoft' },
      });
    }

    for (const node of jsonLd) {
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(node)]);
    }

    // ── Racine : aiguillage vers la langue, AVANT le rendu ─────────────────
    // Dans un composant Vue, la redirection ne part qu'une fois la page montée :
    // le sélecteur reste affiché ~1 s, ce qui se voit. Ici le script est dans le
    // <head>, donc il s'exécute avant que le corps ne soit peint.
    // `location.replace` n'ajoute pas d'entrée d'historique : le bouton Retour
    // ne rebouclerait pas sur cette page.
    // `#choose` court-circuite l'aiguillage pour afficher la liste des langues.
    if (isRoot) {
      const codes = JSON.stringify(langs.map((l) => l.code));
      head.push(['script', {}, `(function(){try{
if(location.hash==='#choose')return;
var c=${codes},b=${JSON.stringify(base)},p=null;
try{var s=localStorage.getItem('lsde-docs-lang');if(s&&c.indexOf(s)>-1)p=s;}catch(e){}
if(!p){var n=navigator.languages||[navigator.language||'en'];
for(var i=0;i<n.length;i++){var l=String(n[i]).split('-')[0].toLowerCase();if(c.indexOf(l)>-1){p=l;break;}}}
location.replace(b+(p||'en')+'/');}catch(e){}})();`]);
    }
  },

  markdown: {
    // Les titres par défaut des blocs `:::`, quand une page n'en écrit pas. Français seulement tant
    // que la V2 n'existe qu'en français ; ils deviendront propres à chaque langue avec les traductions.
    container: {
      tipLabel: 'Astuce',
      infoLabel: 'Info',
      warningLabel: 'Attention',
      dangerLabel: 'Danger',
      detailsLabel: 'Détails',
    },
    // Les six couleurs de code du logiciel (theme.const.ts) sont celles de VS Code
    // Dark+/Light+ : on prend le thème Shiki correspondant plutôt que de les redéfinir.
    theme: { light: 'light-plus', dark: 'dark-plus' },
    lineNumbers: false,
    image: { lazyLoading: true },
    config(md) {
      // VitePress ne protège que les blocs ``` ; en code inline, `{{x}}` serait
      // compilé par Vue. On ajoute v-pre pour que `{{count}}` s'affiche tel quel.
      const codeInline = md.renderer.rules.code_inline!;
      md.renderer.rules.code_inline = (tokens, idx, options, env, self) =>
        codeInline(tokens, idx, options, env, self).replace(/^<code/, '<code v-pre');
    },
  },

  locales,

  themeConfig: {
    logo: '/brand/lsde-64x64.webp',
    siteTitle: product.shortName,
    search: {
      provider: 'local',
      options: {
        locales: Object.fromEntries(langs.map((l) => [l.code, searchLocale(l.code)])),
      },
    },
    socialLinks: [
      { icon: 'discord', link: product.links.discord },
      { icon: 'github', link: product.links.github },
    ],
    externalLinkIcon: true,
    footer: {
      message: `${product.name} ${product.version} — documentation`,
      copyright: `© ${new Date().getFullYear()} LepaSoft`,
    },
  },
});
