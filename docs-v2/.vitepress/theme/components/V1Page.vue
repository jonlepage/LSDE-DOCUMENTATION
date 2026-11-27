<script setup lang="ts">
// V1Page.vue : la page V1 du même sujet, à la place du contenu V2, quand l'onglet V1 est actif.
// En développement seulement ; l'état et ce qui persiste sont décrits dans versionCompare.ts.
//
// Le cadre reste monté pendant un aller-retour V1 → V2 → V1 sur la même page : il garde ainsi sa
// propre position de lecture. Il n'est chargé qu'une fois la V1 demandée, et oublié au changement
// de page.
import { computed, ref, watch } from 'vue';
import { useData } from 'vitepress';
import { isGuidePage, shownDocsVersion, v1UrlOf } from '../versionCompare';

const { page } = useData();

const isShowingV1 = computed(
  () => import.meta.env.DEV && shownDocsVersion.value === 'v1' && isGuidePage(page.value.relativePath),
);
const v1Url = computed(() => v1UrlOf(page.value.relativePath));
const loadedUrl = ref<string | undefined>(undefined);

watch(
  [v1Url, isShowingV1],
  ([url, showing]) => {
    if (url === undefined) loadedUrl.value = undefined;
    else if (showing) loadedUrl.value = url;
    else if (loadedUrl.value !== url) loadedUrl.value = undefined;
  },
  { immediate: true },
);
</script>

<template>
  <iframe
    v-if="loadedUrl !== undefined"
    class="v1Frame"
    :class="{ isShown: isShowingV1 }"
    :src="loadedUrl"
    title="Documentation V1"
  />
  <p v-if="isShowingV1 && v1Url === undefined" class="v1Missing">
    La V1 n'avait pas de page sur ce sujet : la page V2 reste affichée.
  </p>
</template>

<style>
/* Non scopé : ces règles visent le gabarit de VitePress autour du composant. */
.VPDoc:has(.v1Frame.isShown) {
  padding: 0 !important;
}

.VPDoc:has(.v1Frame.isShown) > .container {
  display: none;
}

.v1Frame {
  display: none;
  width: 100%;
  height: calc(100vh - var(--vp-nav-height));
  border: 0;
}

.v1Frame.isShown {
  display: block;
}

.v1Missing {
  max-width: 688px;
  margin: 0 auto 24px;
  padding: 8px 12px;
  border-left: 3px solid var(--lsde-warning);
  background-color: var(--vp-c-bg-soft);
  font-size: 14px;
  color: var(--vp-c-text-2);
}
</style>
