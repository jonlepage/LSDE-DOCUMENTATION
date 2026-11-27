// sequence-generation.ts — les captures de la page « Générer une scène avec un LLM ».
//
// AUCUN MODÈLE N'EST APPELÉ. La fenêtre de requête est photographiée puis annulée ; le mode différence
// est obtenu en jouant l'agent MCP externe (lsde_begin_sequence, puis une passe soumise), et la
// proposition est REFUSÉE à la fin : la scène de la démo revient telle qu'elle était.

import { CdpSession, listTargets } from '../../../LSDE-Showcase/src/cdp/cdpSession.ts';
import { PORTS } from '../../../LSDE-Showcase/src/config.ts';
import type { Shot } from '../capture.ts';
import { loadLayout } from '../stage.ts';

const WINDOW = 'Generate a sequence';
const SCENE = '__blueprints__.forge_visit';

async function cancelGenerationWindow(): Promise<void> {
  const page = (await listTargets(PORTS.remoteDebugging)).find((target) => target.title === WINDOW);
  if (page === undefined) return;
  const session = await CdpSession.connect(page.webSocketDebuggerUrl);
  try {
    // Le dernier « Cancel » visible est celui du pied ; le premier appartient aux tâches de la consigne.
    const point = await session.evaluate<{ x: number; y: number }>("(() => { const all = [...document.querySelectorAll('button')].filter((b) => b.textContent.trim() === 'Cancel' && b.getBoundingClientRect().height > 0); const r = all[all.length - 1].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()");
    await session.send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point });
    await session.send('Input.dispatchMouseEvent', { type: 'mousePressed', ...point, button: 'left', clickCount: 1 });
    await session.send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...point, button: 'left', clickCount: 1 });
  } finally {
    session.close();
  }
}

export const SEQUENCE_GENERATION_SHOTS: readonly Shot[] = [
  {
    id: 'window',
    window: WINDOW,
    region: 'window',
    scale: 1,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'BLUEPRINT');
      await lsde.settle(400);
      await lsde.click({ selector: '.bpActions [title="Generate with AI"]' });
      await lsde.settle(1500);
    },
    cleanup: async (lsde) => {
      await cancelGenerationWindow();
      await lsde.settle(600);
    },
    zones: [
      { target: { selector: '.seqGenScope' }, label: '1' },
      { target: { selector: '.seqGenDirectiveWrap' }, label: '2' },
      { target: { selector: '.seqGenContract' }, label: '3' },
      { target: { selector: '.seqGenSection', nth: 0 }, label: '4' },
      { target: { selector: '.seqGenTones' }, label: '5' },
      { target: { selector: '.seqGenKinds' }, label: '6' },
      { target: { selector: '.seqGenFoot' }, label: '7' },
    ],
  },
  {
    id: 'diff',
    region: { selector: '.blueprints' },
    keepPointer: false,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'BLUEPRINT');
      await lsde.settle(400);
      await lsde.mcp('lsde_begin_sequence', { scene: SCENE, directive: 'After she dismisses the player, Orla adds one grudging line.' });
      const cards = await lsde.mcp<{ cards: { id: string; label: string }[] }>('lsde_list_variable_cards', {});
      const orla = cards.cards.find((card) => card.label === 'Orla')?.id;
      await lsde.mcp('lsde_submit_sequence', {
        nodes: [{ nodeId: 'grudge', kind: 'dialog', actorCardIds: [orla], text: { en: 'And close the door. The heat escapes.', fr: 'Et ferme la porte. La chaleur s’échappe.' } }],
        links: [{ fromNodeId: `${SCENE}.DIALOG-003`, toNodeId: 'grudge' }],
        done: true,
      });
      await lsde.settle(1500);
    },
    cleanup: async (lsde) => {
      await lsde.click({ selector: '.generationHud button', text: 'Refuse', closest: 'button' });
      await lsde.settle(800);
    },
    zones: [
      { target: { selector: '.generationHudHead' }, label: '1' },
      { target: { selector: '.generationHud button', text: 'Retry', closest: 'button' }, label: '2' },
      { target: { selector: '.generationHud button', text: 'Refuse', closest: 'button' }, label: '3' },
      { target: { selector: '.generationHud button', text: 'Accept', closest: 'button' }, label: '4' },
    ],
  },
];
