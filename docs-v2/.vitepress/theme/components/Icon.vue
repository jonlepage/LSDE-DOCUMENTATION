<script setup lang="ts">
// Icon — UN PICTO DE LSDE, au fil du texte : `<Icon name="FILTER" />` pour ICON_FILTER.
//
// Le tracé vient du catalogue du logiciel (LSDE2/src/ui/theme/icons.const.ts), exporté par
// `npm run icons` dans data/icons.json : le lecteur voit exactement le dessin du bouton qu'il cherche.
// Le trait garde 1,5 pixel à l'écran quelle que soit la taille, comme dans LSDE.
import { computed } from 'vue';
import icons from '../../data/icons.json';

const props = defineProps<{ name: string; tone?: 'accent' | 'success' | 'warning' | 'danger' | 'muted' }>();
const paths = computed(() => (icons as Record<string, string[]>)[props.name]);
</script>

<template>
  <svg
    v-if="paths"
    class="lsde-icon"
    :class="tone && `is-${tone}`"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-for="(d, index) in paths" :key="index" :d="d" />
  </svg>
  <span v-else class="lsde-icon-missing">[{{ name }} : lancer npm run icons]</span>
</template>

<style scoped>
.lsde-icon {
  display: inline-block;
  width: 1.15em;
  height: 1.15em;
  vertical-align: -0.2em;
  overflow: visible;
}
.lsde-icon path {
  stroke-width: 1.5px;
  vector-effect: non-scaling-stroke;
}
.lsde-icon.is-accent { color: var(--vp-c-brand-1); }
.lsde-icon.is-success { color: var(--vp-c-green-1); }
.lsde-icon.is-warning { color: var(--vp-c-warning-1); }
.lsde-icon.is-danger { color: var(--vp-c-danger-1); }
.lsde-icon.is-muted { color: var(--vp-c-text-2); }
.lsde-icon-missing {
  color: var(--lsde-warning);
  font-size: 12px;
}
</style>
