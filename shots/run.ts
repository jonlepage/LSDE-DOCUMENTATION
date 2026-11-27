// run.ts — LA COMMANDE DES CAPTURES.
//
//   npm run shots -- demo              construit la démo dans l'instance (sans rien photographier)
//   npm run shots -- <page>            les captures d'une page (shots/pages/<page>.ts)
//   npm run shots -- <page> <id>       une seule capture de cette page
//   npm run shots -- all               toutes les pages
//
// Prérequis : l'instance de l'atelier, lancée à part et gardée vivante —
//   cd ../LSDE-Showcase && npm run serve -- --locale en-US     (« npm run serve -- stop » la ferme)

import { connectToLsde } from './lsde.ts';
import { ensureDemo, ensureNoProject } from './demo.ts';
import { captureShot } from './capture.ts';
import { PAGES } from './pages/index.ts';

const [pageName, onlyId] = process.argv.slice(2);
if (pageName === undefined) {
  console.log(`Pages connues : demo, all, ${Object.keys(PAGES).join(', ')}`);
  process.exit(1);
}

const lsde = await connectToLsde();
try {
  if (pageName === 'demo') {
    await ensureDemo(lsde);
    console.log('✓ démo prête');
  } else {
    const names = pageName === 'all' ? Object.keys(PAGES) : [pageName];
    for (const name of names) {
      const page = PAGES[name];
      if (page === undefined) throw new Error(`Page inconnue : ${name}. Connues : ${Object.keys(PAGES).join(', ')}`);
      if (page.project === 'none') await ensureNoProject(lsde);
      else await ensureDemo(lsde);
      for (const shot of page.shots) {
        if (onlyId !== undefined && shot.id !== onlyId) continue;
        const written = await captureShot(lsde, name, shot);
        console.log(`✓ ${name}/${shot.id}  ${written.width}×${written.height}  ${written.highlights} zone(s)`);
      }
    }
  }
} finally {
  lsde.instance.stop();
}
