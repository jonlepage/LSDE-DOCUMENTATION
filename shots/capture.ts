// capture.ts — UNE CAPTURE : préparer l'écran, mesurer, photographier une région, ranger.
//
// LES ZONES NE SONT JAMAIS DESSINÉES DANS L'IMAGE. On relève leur rectangle dans la page au moment de
// la photo, en fractions de la région, et le site les dessine par-dessus (DocShot.vue). Trois choses en
// découlent :
//   • un numéro ou un cadre se corrige sans reprendre la photo ;
//   • la légende de la page et les numéros de l'image ne peuvent pas diverger : les numéros viennent
//     d'ici, une seule fois ;
//   • quand l'interface de LSDE change, `npm run shots -- <page>` refait images ET zones d'un coup.
//
// La région se nomme par un sélecteur ou par un texte à l'écran, jamais par des pixels : une fenêtre
// d'une autre taille, un panneau déplacé, et la capture retombe quand même au bon endroit.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CdpSession, listTargets } from '../../LSDE-Showcase/src/cdp/cdpSession.ts';
import { PORTS } from '../../LSDE-Showcase/src/config.ts';
import type { LsdeInstance } from '../../LSDE-Showcase/src/launch/lsdeInstance.ts';
import type { Lsde } from './lsde.ts';
import { measure, type Rect, type Target } from './target.ts';

export type { Target };

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS_DIR = path.join(ROOT, 'docs-v2/public/shots');
const SHOTS_INDEX = path.join(ROOT, 'docs-v2/.vitepress/data/shots.json');

/**
 * Agrandissement de la photo par rapport à l'écran, par défaut. À 2, le texte reste net sur un écran
 * haute densité et quand le lecteur ouvre l'image en grand ; le poids reste raisonnable en WebP.
 */
const DEFAULT_CAPTURE_SCALE = 2;
const WEBP_QUALITY = 90;
/** Ce que LSDE affiche quelques secondes puis retire : jamais sur une photo de documentation. */
const TRANSIENT_SELECTORS = '.toastStack';

export interface Zone {
  readonly target: Target;
  /** Le numéro posé sur la zone ; la légende de la page reprend le même. Sans numéro : un cadre seul. */
  readonly label?: string;
  /** Marge autour de l'élément, en pixels de l'écran. */
  readonly pad?: number;
}

export interface Shot {
  readonly id: string;
  /**
   * Ce que la photo garde : un élément rogné à son rectangle, le rectangle qui réunit plusieurs
   * éléments (une ligne de l'arbre et le menu qu'elle a ouvert), ou la fenêtre entière.
   */
  readonly region: Target | readonly Target[] | 'window';
  /** Agrandissement propre à cette photo : 1 pour la fenêtre entière, qui serait sinon énorme. */
  readonly scale?: number;
  /** Élargit (positif) ou resserre (négatif) la région : un nombre, ou [haut, droite, bas, gauche]. */
  readonly margin?: number | readonly [number, number, number, number];
  /** Ne garde que le haut de la région, en pixels de l'écran (un arbre plus haut que ce qu'on montre). */
  readonly maxHeight?: number;
  /** Prépare l'écran avant la photo : sélection, menu ouvert, survol. */
  readonly prepare?: (lsde: Lsde) => Promise<void>;
  /** Remet l'écran dans son état d'avant (ferme le menu), pour la capture suivante. */
  readonly cleanup?: (lsde: Lsde) => Promise<void>;
  /** Laisse la souris où `prepare` l'a mise (une infobulle, un survol) ; sinon elle sort de la région. */
  readonly keepPointer?: boolean;
  /**
   * Le TITRE d'une fenêtre détachée de LSDE (« Notes », « References ») : la région et les zones se
   * mesurent dans cette fenêtre, et c'est elle qu'on photographie. Un panneau qui n'a jamais eu de
   * place dans le dock s'ouvre ainsi, dans sa propre fenêtre.
   */
  readonly window?: string;
  readonly zones?: readonly Zone[];
}

/** La session d'une fenêtre détachée de l'instance, retrouvée par son titre. */
async function connectToWindow(title: string): Promise<CdpSession> {
  const deadline = Date.now() + 10_000;
  for (;;) {
    const page = (await listTargets(PORTS.remoteDebugging)).find((target) => target.type === 'page' && target.title === title);
    if (page !== undefined) return CdpSession.connect(page.webSocketDebuggerUrl);
    if (Date.now() > deadline) throw new Error(`Fenêtre détachée introuvable : « ${title} »`);
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
}

/** Les entrées de `shots.json` : ce que DocShot.vue lit pour dessiner ses zones. */
export interface ShotRecord {
  /** Taille de l'image en pixels. */
  width: number;
  height: number;
  /** Rectangles en FRACTIONS de l'image (0 à 1), donc justes à toute largeur d'affichage. */
  zones: { x: number; y: number; w: number; h: number; label?: string }[];
}

/** Largeur et hauteur lues dans l'en-tête du fichier WebP (VP8, VP8L ou VP8X). */
function webpSize(data: Buffer): { width: number; height: number } {
  const chunk = data.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return { width: 1 + data.readUIntLE(24, 3), height: 1 + data.readUIntLE(27, 3) };
  if (chunk === 'VP8L') {
    const bits = data.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8 ') return { width: data.readUInt16LE(26) & 0x3fff, height: data.readUInt16LE(28) & 0x3fff };
  throw new Error(`En-tête WebP inattendu : ${chunk}`);
}

function readIndex(): Record<string, ShotRecord> {
  return fs.existsSync(SHOTS_INDEX) ? (JSON.parse(fs.readFileSync(SHOTS_INDEX, 'utf8')) as Record<string, ShotRecord>) : {};
}

export async function captureShot(lsde: Lsde, page: string, shot: Shot): Promise<{ width: number; height: number; highlights: number }> {
  if (shot.prepare !== undefined) await shot.prepare(lsde);
  await lsde.settle(400);

  const windowSession = shot.window === undefined ? undefined : await connectToWindow(shot.window);
  const surface: LsdeInstance =
    windowSession === undefined ? lsde.instance : { session: windowSession, outputLines: [], stop: () => windowSession.close() };
  try {
    const viewport = await surface.session.evaluate<{ width: number; height: number }>('({ width: innerWidth, height: innerHeight })');
    let region: Rect;
    if (shot.region === 'window') region = { x: 0, y: 0, width: viewport.width, height: viewport.height };
    else {
      const targets: readonly Target[] = Array.isArray(shot.region) ? shot.region : [shot.region as Target];
      const rects: Rect[] = [];
      for (const target of targets) rects.push(await measure(surface, target, 'Région'));
      const x = Math.min(...rects.map((r) => r.x));
      const y = Math.min(...rects.map((r) => r.y));
      region = {
        x,
        y,
        width: Math.max(...rects.map((r) => r.x + r.width)) - x,
        height: Math.max(...rects.map((r) => r.y + r.height)) - y,
      };
    }
    const [top, right, bottom, left] =
      typeof shot.margin === 'number' ? [shot.margin, shot.margin, shot.margin, shot.margin] : (shot.margin ?? [0, 0, 0, 0]);
    region = { x: region.x - left, y: region.y - top, width: region.width + left + right, height: region.height + top + bottom };
    if (shot.maxHeight !== undefined) region.height = Math.min(region.height, shot.maxHeight);
    // Jamais hors de la fenêtre : la photo n'aurait rien à y montrer.
    region.x = Math.max(0, Math.round(region.x));
    region.y = Math.max(0, Math.round(region.y));
    region.width = Math.round(Math.min(region.width, viewport.width - region.x));
    region.height = Math.round(Math.min(region.height, viewport.height - region.y));

    const zones: ShotRecord['zones'] = [];
    for (const zone of shot.zones ?? []) {
      const rect = await measure(surface, zone.target, `Zone ${zone.label ?? ''}`);
      const pad = zone.pad ?? 3;
      const x = Math.max(rect.x - pad, region.x);
      const y = Math.max(rect.y - pad, region.y);
      const w = Math.min(rect.x + rect.width + pad, region.x + region.width) - x;
      const h = Math.min(rect.y + rect.height + pad, region.y + region.height) - y;
      if (w <= 0 || h <= 0) throw new Error(`Zone ${zone.label ?? ''} hors de la région photographiée : ${JSON.stringify(zone.target)}`);
      const round = (value: number): number => Math.round(value * 10000) / 10000;
      zones.push({
        x: round((x - region.x) / region.width),
        y: round((y - region.y) / region.height),
        w: round(w / region.width),
        h: round(h / region.height),
        ...(zone.label === undefined ? {} : { label: zone.label }),
      });
    }

    if (shot.keepPointer !== true) {
      // La souris de coulisse laisse un survol allumé là où elle a cliqué : on l'écarte de la région.
      await surface.session.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: viewport.width - 2, y: viewport.height - 2 });
      await lsde.settle(250);
    }

    // LES MESSAGES PASSAGERS SORTENT DE LA PHOTO : chaque appel du pont MCP s'annonce en bas à droite
    // pendant quelques secondes, et la préparation en fait. Ils sont masqués le temps de la photo, rien
    // de plus — LSDE n'est pas modifié.
    await surface.session.evaluate(`document.querySelectorAll(${JSON.stringify(TRANSIENT_SELECTORS)}).forEach((e) => { e.style.visibility = 'hidden'; })`);
    const answer = await surface.session.send<{ data: string }>('Page.captureScreenshot', {
      format: 'webp',
      quality: WEBP_QUALITY,
      clip: { ...region, scale: shot.scale ?? DEFAULT_CAPTURE_SCALE },
      fromSurface: true,
      captureBeyondViewport: false,
    });
    await surface.session.evaluate(`document.querySelectorAll(${JSON.stringify(TRANSIENT_SELECTORS)}).forEach((e) => { e.style.visibility = ''; })`);
    const image = Buffer.from(answer.data, 'base64');
    const size = webpSize(image);

    const file = path.join(SHOTS_DIR, page, `${shot.id}.webp`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, image);

    const index = readIndex();
    index[`${page}/${shot.id}`] = { width: size.width, height: size.height, zones };
    const sorted = Object.fromEntries(Object.entries(index).sort(([a], [b]) => a.localeCompare(b)));
    fs.writeFileSync(SHOTS_INDEX, `${JSON.stringify(sorted, null, 2)}\n`);

    if (shot.cleanup !== undefined) await shot.cleanup(lsde);
    return { ...size, highlights: zones.length };
  } finally {
    windowSession?.close();
  }
}
