<script setup lang="ts">
// Zone — LE NUMÉRO D'UNE ZONE, cité au fil d'une phrase : « tapez le chemin <Zone for="keys-tree/create-key" n="3" /> ».
//
// Même pastille que sur la capture ; la survoler allume la zone. C'est ce qui permet d'écrire un
// pas-à-pas sans légende séparée, en gardant le lien avec l'image.
import { focusZone, isFocused } from '../shotFocus';

defineProps<{ for: string; n: string }>();
</script>

<template>
  <span
    class="zone-ref"
    :class="{ 'is-active': isFocused($props.for, n) }"
    @mouseenter="focusZone($props.for, n)"
    @mouseleave="focusZone($props.for, null)"
  >{{ n }}</span>
</template>

<style scoped>
.zone-ref {
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  margin: 0 2px;
  vertical-align: 0.1em;
  font: 700 10.5px/1 var(--vp-font-family-mono);
  color: var(--lsde-on-accent);
  background: var(--lsde-accent);
  cursor: default;
  transition: box-shadow 0.15s;
}
.zone-ref.is-active {
  box-shadow: 0 0 0 3px rgba(224, 81, 126, 0.35);
}
</style>
