<script setup lang="ts">
// ShotLegend — LA LÉGENDE D'UNE CAPTURE : une liste numérotée en Markdown, reliée à ses zones.
//
//   <ShotLegend for="keys-tree/overview">
//
//   1. **Filtres** — …
//   2. …
//
//   </ShotLegend>
//
// L'élément n de la liste répond à la zone « n » de la capture. Survoler l'un allume l'autre ; les
// numéros ont la forme des pastilles de l'image, pour que l'œil fasse le lien sans chercher.
import { onBeforeUnmount, onMounted, ref, watchEffect } from 'vue';
import { focusZone, shotFocus } from '../shotFocus';

const props = defineProps<{ for: string }>();
const root = ref<HTMLElement | null>(null);

function labelOf(item: Element): string | null {
  const list = item.parentElement;
  if (list === null || list.tagName !== 'OL') return null;
  const start = Number((list as HTMLOListElement).start || 1);
  return String(start + [...list.children].indexOf(item));
}

function onOver(event: MouseEvent): void {
  const item = (event.target as Element).closest('li');
  if (item === null || !root.value?.contains(item)) return;
  focusZone(props.for, labelOf(item));
}

function onLeave(): void {
  focusZone(props.for, null);
}

let stop: (() => void) | undefined;
onMounted(() => {
  stop = watchEffect(() => {
    const wanted = shotFocus.shot === props.for ? shotFocus.label : null;
    for (const item of root.value?.querySelectorAll(':scope > ol > li') ?? []) {
      item.classList.toggle('is-active', wanted !== null && labelOf(item) === wanted);
    }
  });
});
onBeforeUnmount(() => stop?.());
</script>

<template>
  <div ref="root" class="shot-legend" @mouseover="onOver" @mouseleave="onLeave">
    <slot />
  </div>
</template>

<style scoped>
.shot-legend :deep(> ol) {
  list-style: none;
  counter-reset: legend;
  padding-inline-start: 0;
  margin: 0.4rem 0;
}
.shot-legend :deep(> ol > li) {
  position: relative;
  counter-increment: legend;
  margin: 0;
  padding-block: 7px;
  padding-inline: 38px 10px;
  border-inline-start: 2px solid transparent;
  transition: background-color 0.15s, border-color 0.15s;
}
.shot-legend :deep(> ol > li + li) {
  margin-top: 2px;
}
.shot-legend :deep(> ol > li::before) {
  content: counter(legend);
  position: absolute;
  inset-inline-start: 8px;
  top: 8px;
  display: grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  padding: 0 4px;
  font: 700 11px/1 var(--vp-font-family-mono);
  color: var(--lsde-on-accent);
  background: var(--lsde-accent);
}
.shot-legend :deep(> ol > li.is-active) {
  background: var(--vp-c-brand-soft);
  border-inline-start-color: var(--lsde-accent);
}
.shot-legend :deep(> ol > li > p) {
  margin: 0;
}
</style>
