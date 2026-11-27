<script setup lang="ts">
// Ui — UN ÉLÉMENT DE L'INTERFACE NOMMÉ DANS LE TEXTE : bouton, menu, case, champ.
//
//   <Ui i18n="panel.keysTree.filters" icon="FILTER" en="Filters">Filtres</Ui>
//
// Le libellé de la langue de la page, son picto de LSDE, et le libellé anglais en retrait : les
// captures montrent l'interface en anglais, le lecteur la voit peut-être dans sa langue, et les deux
// doivent pouvoir se reconnaître. `i18n` n'est pas affiché : c'est la clé du dictionnaire de LSDE,
// contre laquelle `npm run review` vérifie les deux libellés.
import Icon from './Icon.vue';

defineProps<{ i18n?: string; icon?: string; en?: string }>();
</script>

<template>
  <span class="ui-label" :class="{ 'has-icon': icon }">
    <Icon v-if="icon" :name="icon" />
    <span class="ui-label__text"><slot /></span>{{ en ? ' ' : '' }}<span v-if="en" class="ui-label__en" :title="`English UI: ${en}`">{{ en }}</span>
  </span>
</template>

<style scoped>
/* UN BOUTON SE DÉPLACE ENTIER, ET SE REPLIE SEULEMENT S'IL EST PLUS LARGE QUE LA COLONNE.
   - `inline-block` : en fin de ligne, il passe entier à la ligne suivante au lieu de se couper. Un bouton
     simplement « en ligne » se coupait au dernier espace qui tenait, même quand il aurait tenu entier.
   - L'anglais est insécable : s'il dépasse toute la colonne, il se replie DANS son cadre, d'abord entre le
     français et l'anglais, au lieu de déborder sur l'image ou sur « Sur cette page ». Le français ne se
     replie lui-même que s'il est à lui seul plus large que la colonne.
   - Le picto est posé dans la marge gauche : en ligne, il partait seul sur une ligne au-dessus du texte.
   - `100% - 1ch` : la place d'un caractère reste après lui, pour que le point qui le suit ne parte pas seul
     sur la ligne suivante (il est collé : on ne coupe jamais avant une ponctuation). */
.ui-label {
  display: inline-block;
  max-width: calc(100% - 1ch);
  padding: 1px 7px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-size: 0.92em;
  font-weight: 600;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}
.ui-label.has-icon {
  position: relative;
  padding-inline-start: calc(7px + 1.15em + 6px);
}
.ui-label__en {
  white-space: nowrap;
}
/* DANS UN TABLEAU, IL NE SE REPLIE PAS : la colonne s'élargit plutôt que de ranger deux lignes de bouton. */
td .ui-label {
  max-width: none;
  white-space: nowrap;
}
/* Centré sur la PREMIÈRE ligne du bouton : (1.5em de ligne − 1.15em de picto) / 2, plus le bord. */
.ui-label :deep(.lsde-icon) {
  position: absolute;
  top: calc(1px + 0.175em);
  inset-inline-start: 7px;
  color: var(--vp-c-text-2);
}
.ui-label__en {
  margin-inline-start: 2px;
  padding-inline-start: 6px;
  border-inline-start: 1px solid var(--vp-c-divider);
  font-weight: 400;
  font-size: 0.86em;
  color: var(--vp-c-text-3);
}
</style>
