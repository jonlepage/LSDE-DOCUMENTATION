<script setup lang="ts">
// PageCards — LES PAGES OÙ ALLER ENSUITE, en cartes : `<PageCards pages="writing/key-naming translation/localization" />`.
//
// Le titre et la description viennent du frontmatter de chaque page (pages.data.ts) et le nom de la
// section du manifeste : renommer une page renomme ses cartes partout. Un chemin qui ne mène à rien
// est affiché comme tel au lieu d'être ignoré.
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import { data as pages } from '../pages.data';
import structure from '../../data/structure.json';

const props = defineProps<{ pages: string }>();
const { lang } = useData();

const sections = structure.sections as { id: string; labels: Record<string, string> }[];

const cards = computed(() =>
  props.pages
    .split(/[\s,]+/)
    .filter(Boolean)
    .map((path) => {
      const url = `/${lang.value}/${path}`;
      const page = pages.find((candidate) => candidate.url === url);
      const sectionId = path.split('/')[0];
      return {
        path,
        url: withBase(url),
        title: page?.title ?? path,
        description: page?.description ?? '',
        section: sections.find((section) => section.id === sectionId)?.labels[lang.value] ?? sectionId,
        isMissing: page === undefined,
      };
    }),
);
</script>

<template>
  <div class="page-cards">
    <a v-for="card in cards" :key="card.path" class="page-card" :class="{ 'is-missing': card.isMissing }" :href="card.url">
      <span class="page-card__section">{{ card.section }}</span>
      <span class="page-card__title">{{ card.title }}</span>
      <span v-if="card.description" class="page-card__description">{{ card.description }}</span>
      <span class="page-card__arrow" aria-hidden="true">→</span>
    </a>
  </div>
</template>

<style scoped>
.page-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
  margin: 1.2rem 0;
}
.page-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px 16px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  text-decoration: none !important;
  transition: border-color 0.2s, transform 0.15s;
}
.page-card:hover {
  border-color: var(--lsde-accent);
  transform: translateY(-1px);
}
.page-card__section {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}
.page-card__title {
  font-weight: 600;
  color: var(--vp-c-text-1);
  padding-inline-end: 18px;
}
.page-card__description {
  font-size: 13px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.page-card__arrow {
  position: absolute;
  inset-inline-end: 14px;
  top: 30px;
  color: var(--vp-c-text-3);
  transition: color 0.2s, transform 0.2s;
}
.page-card:hover .page-card__arrow {
  color: var(--vp-c-brand-1);
  transform: translateX(3px);
}
/* En arabe, la lecture va vers la gauche : la flèche aussi. */
[dir='rtl'] .page-card__arrow {
  transform: scaleX(-1);
}
[dir='rtl'] .page-card:hover .page-card__arrow {
  transform: translateX(-3px) scaleX(-1);
}
.page-card.is-missing {
  border-style: dashed;
  border-color: var(--lsde-warning);
}
</style>
