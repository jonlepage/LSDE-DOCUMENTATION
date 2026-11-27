// badgeLayout.ts — OÙ POSER LE NUMÉRO DE CHAQUE ZONE, sans qu'il en recouvre un autre.
//
// Un numéro collé au coin de sa zone se chevauchait dès que deux boutons étaient voisins (Jonathan,
// 2026-11-22). Chaque numéro essaie donc plusieurs places autour de sa zone, dans un ordre qui
// dépend de sa forme, et prend la première qui ne touche aucun numéro déjà posé ni aucune autre zone.
// Il a le droit de sortir de l'image, d'une marge bornée : mieux vaut un numéro dehors qu'un tas.
//
// Fonction pure, en pixels d'affichage : DocShot.vue l'appelle avec la largeur mesurée, et
// `npm run review` avec la largeur que la page donne à la capture, pour signaler un chevauchement
// avant que quelqu'un le voie.

export interface LayoutZone {
  /** Fractions de l'image, comme dans shots.json. */
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
}

export interface BadgePlacement {
  label: string;
  /** Centre du numéro, en fractions de l'image (peut sortir de 0..1 : un numéro posé dehors). */
  cx: number;
  cy: number;
  /** Aucune place libre trouvée : le numéro en recouvre un autre. */
  isCrowded: boolean;
}

/** Hauteur d'un numéro, en pixels d'affichage (DocShot le dessine à cette taille). */
export const BADGE_SIZE = 19;
/** Largeur : un chiffre tient dans un carré, deux chiffres l'élargissent (`min-width` + `padding`). */
const badgeWidth = (label: string): number => (label.length > 1 ? 26 : BADGE_SIZE);
const GAP = 3;
/** De combien un numéro peut dépasser du bord de l'image. */
const OUTSIDE_MARGIN = 24;

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const intersects = (a: Box, b: Box, spacing = 0): boolean =>
  a.left < b.right + spacing && b.left < a.right + spacing && a.top < b.bottom + spacing && b.top < a.bottom + spacing;

const boxAt = (cx: number, cy: number, width: number): Box => ({
  left: cx - width / 2,
  top: cy - BADGE_SIZE / 2,
  right: cx + width / 2,
  bottom: cy + BADGE_SIZE / 2,
});

export function layoutBadges(zones: readonly LayoutZone[], width: number, height: number): BadgePlacement[] {
  const boxes = zones.map((z) => ({ left: z.x * width, top: z.y * height, right: (z.x + z.w) * width, bottom: (z.y + z.h) * height }));
  const placed: Box[] = [];
  const result: BadgePlacement[] = [];
  zones.forEach((zone, index) => {
    if (zone.label === undefined) return;
    const bw = badgeWidth(zone.label);
    const half = BADGE_SIZE / 2;
    const halfWidth = bw / 2;
    const z = boxes[index]!;
    const zw = z.right - z.left;
    const zh = z.bottom - z.top;
    const midX = z.left + zw / 2;
    const midY = z.top + zh / 2;

    const outsideLeft = { cx: z.left - halfWidth - GAP, cy: midY };
    const outsideRight = { cx: z.right + halfWidth + GAP, cy: midY };
    const above = { cx: midX, cy: z.top - half - GAP };
    const below = { cx: midX, cy: z.bottom + half + GAP };
    const aboveLeft = { cx: z.left + halfWidth, cy: z.top - half - GAP };
    const corner = { cx: z.left, cy: z.top };
    const insideTopLeft = { cx: z.left + halfWidth + 2, cy: z.top + half + 2 };
    const insideTopRight = { cx: z.right - halfWidth - 2, cy: z.top + half + 2 };

    // L'ORDRE DÉPEND DE LA FORME. Un bouton (étroit) porte son numéro dessus ou dessous ; une bande
    // large (un champ, une ligne) à sa gauche ; une colonne étroite et haute au-dessus.
    const isNarrow = zw < BADGE_SIZE * 3;
    const candidates = isNarrow
      ? [above, below, outsideLeft, outsideRight, corner, insideTopLeft]
      : [outsideLeft, aboveLeft, corner, above, outsideRight, below, insideTopLeft, insideTopRight];

    let chosen = { ...corner, score: Number.POSITIVE_INFINITY };
    for (const [rank, candidate] of candidates.entries()) {
      const box = boxAt(candidate.cx, candidate.cy, bw);
      if (box.left < -OUTSIDE_MARGIN || box.top < -OUTSIDE_MARGIN || box.right > width + OUTSIDE_MARGIN || box.bottom > height + OUTSIDE_MARGIN) continue;
      let score = rank;
      if (placed.some((other) => intersects(box, other, 2))) score += 1000;
      // Couvrir une AUTRE zone cache ce qu'elle montre : pénalité, mais pas refus.
      for (const [otherIndex, other] of boxes.entries()) {
        if (otherIndex !== index && intersects(box, other)) score += 40;
      }
      if (score < chosen.score) chosen = { ...candidate, score };
    }
    placed.push(boxAt(chosen.cx, chosen.cy, bw));
    result.push({ label: zone.label, cx: chosen.cx / width, cy: chosen.cy / height, isCrowded: chosen.score >= 1000 });
  });
  return result;
}
