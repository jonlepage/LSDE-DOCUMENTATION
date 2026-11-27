// versionCompare.ts : le sélecteur V1 | V2 de la barre du haut.
//
// Sur le site construit, « V1 » est un simple lien vers la page V1 du même sujet, servie sous /v1/
// (tools/build-site.ts). En développement, c'est un outil de relecture : la page V1 s'affiche dans la
// page V2, depuis le site en ligne, sans deuxième instance de VitePress à lancer.
//
// Ce qui persiste :
// - la version choisie, d'une page à l'autre et d'un rechargement à l'autre (localStorage). En V1,
//   chaque clic dans la barre latérale ouvre la page V1 du même sujet, d'après le champ `v1` de
//   structure.json ;
// - la position de lecture de chaque page V2 : masquer le contenu V2 ramène la fenêtre en haut, donc
//   on retient où l'on était et on y revient au retour en V2.
import { nextTick, ref } from 'vue';
import structure from '../data/structure.json';

export type DocsVersion = 'v1' | 'v2';

export const DOCS_VERSIONS: readonly DocsVersion[] = ['v1', 'v2'];

const STORAGE_KEY = 'lsde-docs-compare-version';
/** La V1 en ligne, archivée sous /v1/ depuis que la V2 occupe la racine. */
const V1_SITE = 'https://docs.lepasoft.com/v1';

const sections = structure.sections as { id: string; pages: { slug: string; v1?: string }[] }[];

/** `section/slug` de la V2 → chemin de la page V1 sous sa langue (`interface/tree-view`). */
const v1PathBySectionAndSlug = new Map<string, string>(
  sections.flatMap((section) =>
    section.pages.flatMap((page) => (page.v1 === undefined ? [] : [[`${section.id}/${page.slug}`, page.v1] as const])),
  ),
);

/** Une page de guide : `fr/voice/lipsync.md`. L'accueil et la page de choix de langue n'en sont pas. */
const GUIDE_PAGE = /^([^/]+)\/([^/]+)\/([^/]+)\.md$/;

export const shownDocsVersion = ref<DocsVersion>('v2');

const v2ScrollByPage = new Map<string, number>();
let isRestored = false;

export function isGuidePage(relativePath: string): boolean {
  return GUIDE_PAGE.test(relativePath);
}

/** L'adresse V1 du même sujet, ou `undefined` quand la V1 n'avait pas de page dessus. */
export function v1UrlOf(relativePath: string): string | undefined {
  const match = GUIDE_PAGE.exec(relativePath);
  if (match === null) return undefined;
  const [, lang, sectionId, slug] = match;
  const v1Path = v1PathBySectionAndSlug.get(`${sectionId}/${slug}`);
  return v1Path === undefined ? undefined : `${V1_SITE}/${lang}/${v1Path}`;
}

/**
 * Le chemin sur ce site, sans la base, de la page V1 du même sujet : `v1/fr/interface/tree-view`.
 * Sans page V1 sur ce sujet, l'accueil V1 de la langue ; hors langue (la page de choix), l'accueil V1.
 */
export function v1SitePathOf(relativePath: string): string {
  const match = GUIDE_PAGE.exec(relativePath);
  const lang = relativePath.split('/').length > 1 ? relativePath.split('/')[0] : undefined;
  if (match === null) return lang === undefined ? 'v1/' : `v1/${lang}/`;
  const [, guideLang, sectionId, slug] = match;
  const v1Path = v1PathBySectionAndSlug.get(`${sectionId}/${slug}`);
  return v1Path === undefined ? `v1/${guideLang}/` : `v1/${guideLang}/${v1Path}`;
}

/** Relit la version choisie à la session précédente. Appelé au montage : le stockage n'existe pas côté serveur. */
export function restoreShownDocsVersion(): void {
  if (isRestored) return;
  isRestored = true;
  try {
    if (localStorage.getItem(STORAGE_KEY) === 'v1') shownDocsVersion.value = 'v1';
  } catch {
    /* stockage indisponible (navigation privée, réglages stricts) : on reste en V2 */
  }
}

export function showDocsVersion(version: DocsVersion, relativePath: string): void {
  if (version === shownDocsVersion.value) return;
  const hidesV2Content = v1UrlOf(relativePath) !== undefined;
  if (version === 'v1' && hidesV2Content) v2ScrollByPage.set(relativePath, window.scrollY);
  shownDocsVersion.value = version;
  try {
    localStorage.setItem(STORAGE_KEY, version);
  } catch {
    /* stockage indisponible : le choix vaut pour cet onglet seulement */
  }
  const savedScroll = v2ScrollByPage.get(relativePath);
  if (version === 'v2' && hidesV2Content && savedScroll !== undefined) {
    void nextTick(() => requestAnimationFrame(() => window.scrollTo(0, savedScroll)));
  }
}
