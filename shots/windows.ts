// windows.ts — agir dans une fenêtre détachée de l'instance (Assistant, Event log, lecteur…).
//
// La capture sait déjà photographier une fenêtre détachée par son titre (`Shot.window`). Préparer
// son état demande parfois d'y cliquer ou d'y lire : ces fenêtres ont leur propre page, donc leur
// propre session de débogage, retrouvée par le même titre.

import { CdpSession, listTargets } from '../../LSDE-Showcase/src/cdp/cdpSession.ts';
import { PORTS } from '../../LSDE-Showcase/src/config.ts';

export async function isWindowOpen(title: string): Promise<boolean> {
  return (await listTargets(PORTS.remoteDebugging)).some((target) => target.type === 'page' && target.title === title);
}

/** Évalue `expression` dans la fenêtre détachée `title` et rend sa valeur. */
export async function evaluateInWindow<Result>(title: string, expression: string): Promise<Result> {
  const page = (await listTargets(PORTS.remoteDebugging)).find((target) => target.type === 'page' && target.title === title);
  if (page === undefined) throw new Error(`Fenêtre détachée introuvable : « ${title} »`);
  const session = await CdpSession.connect(page.webSocketDebuggerUrl);
  try {
    const answer = await session.send<{ result: { value: Result } }>('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    return answer.result.value;
  } finally {
    session.close();
  }
}
