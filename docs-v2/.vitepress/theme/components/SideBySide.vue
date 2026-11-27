<script setup lang="ts">
// SideBySide — UNE IMAGE À CÔTÉ DU TEXTE QUI L'EXPLIQUE.
//
//   <SideBySide media="left" width="300px">
//   <template #media><DocShot id="keys-tree/overview" /></template>
//
//   Le texte, en Markdown.
//
//   </SideBySide>
//
// L'image reste à l'écran pendant qu'on lit une légende plus longue qu'elle (elle colle en haut). Sur
// un téléphone, les deux s'empilent, l'image d'abord : on regarde, puis on lit.
//
// UN TABLEAU NE VA DANS LE TEXTE QU'À CÔTÉ D'UNE IMAGE ÉTROITE (une colonne d'outils de 60 px). À côté
// d'une capture d'écran, la colonne de texte est trop étroite pour ses boutons à deux langues : ses
// cellules se tronquent derrière une barre de défilement. Il se pose après `</SideBySide>`, pleine largeur.
withDefaults(defineProps<{ media?: 'left' | 'right'; width?: string }>(), { media: 'right', width: '320px' });
</script>

<template>
  <div class="side-by-side" :class="`is-media-${media}`" :style="{ '--media-width': width }">
    <div class="side-by-side__media"><slot name="media" /></div>
    <div class="side-by-side__text"><slot /></div>
  </div>
</template>

<style scoped>
/* LE TEXTE GARDE SA LARGEUR, L'IMAGE CÈDE. Un bouton à deux langues (« Proposer les préversions | Offer
   prereleases ») fait 300 px : à côté d'une capture de 380 px figée, la colonne de texte tombait sous lui,
   et il débordait sur l'image. L'image rétrécit plutôt — ses zones sont en proportions, elles suivent.
   24 em et non 22 : une légende numérotée perd 40 px à gauche pour ses pastilles, et le bouton suivi
   d'un point doit encore y tenir sur une ligne. */
.side-by-side {
  --text-min-width: 24em;
  display: grid;
  gap: 28px;
  align-items: start;
  margin: 1.6rem 0;
}
.side-by-side.is-media-right {
  grid-template-columns: minmax(var(--text-min-width), 1fr) minmax(0, min(var(--media-width), 46%));
}
.side-by-side.is-media-left {
  grid-template-columns: minmax(0, min(var(--media-width), 46%)) minmax(var(--text-min-width), 1fr);
}
.side-by-side.is-media-right .side-by-side__media {
  order: 2;
}
.side-by-side__media {
  position: sticky;
  top: calc(var(--vp-nav-height) + 20px);
}
.side-by-side__media :deep(.doc-shot) {
  margin: 0;
}
.side-by-side__text :deep(> :first-child) {
  margin-top: 0;
}
.side-by-side__text :deep(> :last-child) {
  margin-bottom: 0;
}

@media (max-width: 760px) {
  .side-by-side.is-media-right,
  .side-by-side.is-media-left {
    grid-template-columns: minmax(0, 1fr);
  }
  .side-by-side__media {
    position: static;
    order: 0 !important;
    max-width: var(--media-width);
  }
}
</style>
