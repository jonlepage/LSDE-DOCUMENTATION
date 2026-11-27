<script setup lang="ts">
// VersionTabs.vue : le sélecteur V1 | V2 de la barre du haut. Sur le site construit, « V1 » mène à la
// page V1 du même sujet ; en développement, il bascule l'outil de relecture. Voir versionCompare.ts.
import { computed, onMounted } from 'vue';
import { useData, withBase } from 'vitepress';
import {
  DOCS_VERSIONS,
  isGuidePage,
  restoreShownDocsVersion,
  showDocsVersion,
  shownDocsVersion,
  v1SitePathOf,
} from '../versionCompare';

const { page } = useData();
const isDev = import.meta.env.DEV;
const isCompareVisible = computed(() => isDev && isGuidePage(page.value.relativePath));
const v1Href = computed(() => withBase(`/${v1SitePathOf(page.value.relativePath)}`));

onMounted(() => {
  if (isDev) restoreShownDocsVersion();
});
</script>

<template>
  <div v-if="isCompareVisible" class="versionTabs" role="group" aria-label="Version de la documentation">
    <button
      v-for="version in DOCS_VERSIONS"
      :key="version"
      type="button"
      class="versionTab"
      :class="{ isActive: shownDocsVersion === version }"
      :aria-pressed="shownDocsVersion === version"
      @click="showDocsVersion(version, page.relativePath)"
    >
      {{ version.toUpperCase() }}
    </button>
  </div>
  <div v-else-if="!isDev" class="versionTabs" role="group" aria-label="LSDE">
    <!-- `target="_self"` : la V1 n'est pas une page de ce site, le routeur ne doit pas l'intercepter. -->
    <a class="versionTab" :href="v1Href" target="_self">V1</a>
    <span class="versionTab isActive" aria-current="page">V2</span>
  </div>
</template>

<style scoped>
.versionTabs {
  display: flex;
  align-self: center;
  margin-inline-end: 16px;
  border: 1px solid var(--vp-c-divider);
}

.versionTab {
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.15s, background-color 0.15s;
}

.versionTab:hover {
  color: var(--vp-c-text-1);
}

.versionTab.isActive {
  background-color: var(--lsde-accent);
  color: var(--lsde-on-accent);
}
</style>
