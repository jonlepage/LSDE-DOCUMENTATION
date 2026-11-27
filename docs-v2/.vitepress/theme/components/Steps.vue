<script setup lang="ts">
// Steps — UN PAS-À-PAS : une liste numérotée en Markdown, dessinée comme un parcours.
//
//   <Steps>
//
//   1. **Ouvrir la fenêtre** — …
//   2. …
//
//   </Steps>
</script>

<template>
  <div class="doc-steps"><slot /></div>
</template>

<style scoped>
.doc-steps :deep(> ol) {
  list-style: none;
  counter-reset: step;
  padding-inline-start: 0;
  margin: 1.2rem 0;
}
.doc-steps :deep(> ol > li) {
  position: relative;
  counter-increment: step;
  margin: 0;
  padding: 0 0 18px;
  padding-inline-start: 46px;
}
.doc-steps :deep(> ol > li:last-child) {
  padding-bottom: 0;
}
/* Le numéro, carré, dans l'accent. */
.doc-steps :deep(> ol > li::before) {
  content: counter(step);
  position: absolute;
  inset-inline-start: 0;
  top: 0;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  font: 700 13px/1 var(--vp-font-family-mono);
  color: var(--vp-c-brand-1);
  border: 1px solid var(--lsde-accent);
  background: var(--vp-c-brand-soft);
}
/* Le fil qui relie les étapes. */
.doc-steps :deep(> ol > li:not(:last-child)::after) {
  content: '';
  position: absolute;
  inset-inline-start: 14px;
  top: 32px;
  bottom: 4px;
  width: 1px;
  background: var(--vp-c-divider);
}
.doc-steps :deep(> ol > li > p:first-child) {
  margin-top: 3px;
}
</style>
