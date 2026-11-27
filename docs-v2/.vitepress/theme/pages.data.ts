// pages.data.ts — le titre et la description de chaque page, lus dans leur frontmatter au build.
// Sert aux cartes « Pages liées » (PageCards.vue) : une carte ne recopie jamais un titre à la main.

import { createContentLoader } from 'vitepress';

export interface PageSummary {
  url: string;
  title: string;
  description: string;
}

declare const data: PageSummary[];
export { data };

export default createContentLoader('*/**/*.md', {
  transform: (pages): PageSummary[] =>
    pages.map((page) => ({
      url: page.url.replace(/\.html$/, ''),
      title: String(page.frontmatter.title ?? ''),
      description: String(page.frontmatter.description ?? ''),
    })),
});
