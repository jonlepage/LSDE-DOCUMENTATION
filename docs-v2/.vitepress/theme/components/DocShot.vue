<script setup lang="ts">
// DocShot — UNE CAPTURE DE LSDE ET SES ZONES, dessinées par-dessus l'image.
//
//   <DocShot id="keys-tree/overview" caption="…" />          zones numérotées
//   <DocShot id="keys-tree/in-window" dim />                  le reste de l'image assombri
//
// L'image et la position des zones viennent de `npm run shots` (dossier shots/ du dépôt) : la photo
// dans public/shots/, les rectangles dans data/shots.json, en fractions de l'image. Rien n'est dessiné
// dans l'image elle-même, donc un numéro se déplace sans reprendre la photo, et la capture reste
// juste à toute largeur d'affichage.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { withBase } from 'vitepress';
import shots from '../../data/shots.json';
import { focusZone, isFocused } from '../shotFocus';
import { layoutBadges } from '../badgeLayout';

interface ShotZone {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
}
interface ShotRecord {
  width: number;
  height: number;
  zones: ShotZone[];
}

const props = defineProps<{
  /** `<page>/<capture>`, comme dans shots/pages/<page>.ts. */
  id: string;
  /** Texte de remplacement ; par défaut, la légende. */
  alt?: string;
  caption?: string;
  /** Assombrit tout ce qui n'est pas une zone : pour dire « c'est ici ». */
  dim?: boolean;
  /** Largeur maximale d'affichage (`320px`), quand l'image ne doit pas prendre toute la colonne. */
  width?: string;
}>();

const record = computed<ShotRecord | undefined>(() => (shots as Record<string, ShotRecord>)[props.id]);
const src = computed(() => withBase(`/shots/${props.id}.webp`));
const zoomed = ref(false);

const zoneStyle = (z: ShotZone) => ({
  left: `${z.x * 100}%`,
  top: `${z.y * 100}%`,
  width: `${z.w * 100}%`,
  height: `${z.h * 100}%`,
});

/**
 * « C'EST ICI » : l'image entière est assombrie par un filtre, et chaque zone reprend la même image à
 * pleine lumière, découpée à sa place. Un calque sombre semi-transparent faisait la même chose, mais un
 * navigateur en mode sombre forcé l'inversait en voile BLANC (vu chez Jonathan, 2026-11-22) ; un
 * filtre sur une image ne s'inverse pas.
 */
const litStyle = (z: ShotZone) => ({
  ...zoneStyle(z),
  backgroundImage: `url("${src.value}")`,
  backgroundSize: `${100 / z.w}% ${100 / z.h}%`,
  backgroundPosition: `${z.w < 1 ? (z.x / (1 - z.w)) * 100 : 0}% ${z.h < 1 ? (z.y / (1 - z.h)) * 100 : 0}%`,
});

/**
 * LES NUMÉROS SONT PLACÉS À LA LARGEUR AFFICHÉE (badgeLayout.ts) : leur taille est fixe à l'écran,
 * donc la place qu'ils laissent libre change avec la largeur de l'image. On mesure le cadre, et on
 * replace quand il change. Avant la mesure (rendu côté serveur), une largeur moyenne.
 */
const frame = ref<HTMLElement | null>(null);
const frameWidth = ref(600);
const lightboxWidthPx = ref(1200);
let resizeObserver: ResizeObserver | undefined;

const badgesAt = (width: number) =>
  record.value ? layoutBadges(record.value.zones, width, (width * record.value.height) / record.value.width) : [];
const badges = computed(() => badgesAt(frameWidth.value));
const lightboxBadges = computed(() => badgesAt(lightboxWidthPx.value));
const badgeStyle = (b: { cx: number; cy: number }) => ({ left: `${b.cx * 100}%`, top: `${b.cy * 100}%` });

onMounted(() => {
  if (frame.value === null) return;
  frameWidth.value = frame.value.clientWidth || frameWidth.value;
  resizeObserver = new ResizeObserver(([entry]) => {
    if (entry) frameWidth.value = entry.contentRect.width;
  });
  resizeObserver.observe(frame.value);
});
onBeforeUnmount(() => resizeObserver?.disconnect());

/** Dans la visionneuse : la plus grande taille qui tient dans l'écran, sans déformer. */
function openLightbox(): void {
  const r = record.value;
  if (r === undefined) return;
  lightboxWidthPx.value = Math.min(window.innerWidth * 0.94, (window.innerHeight * 0.9 * r.width) / r.height, r.width);
  zoomed.value = true;
}
</script>

<template>
  <figure v-if="record" class="doc-shot" :style="{ maxWidth: width }">
    <div class="doc-shot__pad">
      <button ref="frame" class="doc-shot__frame" type="button" :aria-label="alt ?? caption ?? 'Agrandir'" @click="openLightbox">
        <img :class="{ 'is-dimmed': dim }" :src="src" :alt="alt ?? caption ?? ''" :width="record.width" :height="record.height" loading="lazy" decoding="async" />
        <template v-if="dim">
          <span v-for="(z, index) in record.zones" :key="`lit-${index}`" class="doc-shot__lit" :style="litStyle(z)" aria-hidden="true" />
        </template>
        <span
          v-for="(z, index) in record.zones"
          :key="index"
          class="doc-shot__zone"
          :class="{ 'is-active': isFocused(id, z.label), 'is-plain': !z.label }"
          :style="zoneStyle(z)"
          @mouseenter="z.label && focusZone(id, z.label)"
          @mouseleave="focusZone(id, null)"
        />
        <span
          v-for="b in badges"
          :key="`badge-${b.label}`"
          class="doc-shot__badge"
          :class="{ 'is-active': isFocused(id, b.label) }"
          :style="badgeStyle(b)"
          @mouseenter="focusZone(id, b.label)"
          @mouseleave="focusZone(id, null)"
        >{{ b.label }}</span>
      </button>
    </div>
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
  <p v-else class="doc-shot__missing">Capture introuvable : {{ id }} — lancer <code>npm run shots</code>.</p>

  <Teleport to="body">
    <Transition name="doc-shot-lightbox">
      <div v-if="zoomed && record" class="doc-shot-lightbox" role="dialog" @click="zoomed = false">
        <div class="doc-shot-lightbox__frame" :style="{ width: `${lightboxWidthPx}px` }">
          <img :class="{ 'is-dimmed': dim }" :src="src" :alt="alt ?? caption ?? ''" :width="record.width" :height="record.height" />
          <template v-if="dim">
            <span v-for="(z, index) in record.zones" :key="`lit-${index}`" class="doc-shot__lit" :style="litStyle(z)" aria-hidden="true" />
          </template>
          <span v-for="(z, index) in record.zones" :key="index" class="doc-shot__zone" :class="{ 'is-plain': !z.label }" :style="zoneStyle(z)" />
          <span v-for="b in lightboxBadges" :key="`badge-${b.label}`" class="doc-shot__badge" :style="badgeStyle(b)">{{ b.label }}</span>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.doc-shot {
  margin: 1.4rem 0;
}

/* Un numéro peut sortir de l'image (badgeLayout.ts) : rien autour ne doit le rogner. */
.doc-shot__pad {
  overflow: visible;
}

.doc-shot__frame {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
  cursor: zoom-in;
  transition: border-color 0.2s;
}
.doc-shot__frame:hover {
  border-color: var(--vp-c-text-3);
}
.doc-shot__frame img {
  display: block;
  width: 100%;
  height: auto;
}

/* Le reste de l'image recule sans disparaître : on doit encore reconnaître la fenêtre autour. */
.doc-shot__frame img.is-dimmed,
.doc-shot-lightbox__frame img.is-dimmed {
  filter: brightness(0.5) saturate(0.75);
}
.doc-shot__lit {
  position: absolute;
  background-repeat: no-repeat;
  pointer-events: none;
}

.doc-shot__zone {
  position: absolute;
  border: 2px solid var(--lsde-accent);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.55), 0 0 14px rgba(224, 81, 126, 0.35);
  transition: box-shadow 0.15s, background-color 0.15s;
}
.doc-shot__zone.is-plain {
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.55);
}
.doc-shot__zone.is-active {
  background: rgba(224, 81, 126, 0.16);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.55), 0 0 0 4px rgba(224, 81, 126, 0.35), 0 0 22px rgba(224, 81, 126, 0.55);
}

.doc-shot__badge {
  position: absolute;
  display: grid;
  place-items: center;
  min-width: 19px;
  height: 19px;
  padding: 0 4px;
  font: 700 11px/1 var(--vp-font-family-mono);
  color: var(--lsde-on-accent);
  background: var(--lsde-accent);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
  /* Centré sur le point que badgeLayout.ts a choisi. La capture reste en anglais, de gauche à droite,
     même dans une page en arabe : ce centrage ne s'inverse pas. */
  /* rtl:ignore */
  transform: translate(-50%, -50%);
  z-index: 1;
  transition: box-shadow 0.15s;
}
.doc-shot__badge.is-active {
  box-shadow: 0 0 0 3px rgba(224, 81, 126, 0.35), 0 1px 4px rgba(0, 0, 0, 0.6);
}

figcaption {
  margin-top: 0.7rem;
  font-size: 13px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.doc-shot__missing {
  padding: 12px 14px;
  border: 1px dashed var(--lsde-warning);
  color: var(--lsde-warning);
  font-size: 13px;
}

.doc-shot-lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  background: rgba(6, 6, 6, 0.88);
  backdrop-filter: blur(8px);
  cursor: zoom-out;
}
.doc-shot-lightbox__frame {
  position: relative;
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.6);
}
.doc-shot-lightbox__frame img {
  display: block;
  width: 100%;
  height: auto;
}
.doc-shot-lightbox-enter-active,
.doc-shot-lightbox-leave-active {
  transition: opacity 0.2s ease;
}
.doc-shot-lightbox-enter-from,
.doc-shot-lightbox-leave-to {
  opacity: 0;
}
</style>
