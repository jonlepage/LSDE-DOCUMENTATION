// Code de jeu fictif, lu par le scanner de code pendant les captures. Il n'est jamais exécuté.
import { t } from '../i18n';

export function buildMainMenu(): string[] {
  return [
    t('menu.main.start'),
    t('menu.main.continue'),
    t('menu.main.options', 'Options'),
    t('menu.main.credits', 'Credits'),
    t('menu.main.quit'),
  ];
}

export function buildPauseMenu(): string[] {
  // t('menu.pause.legacy') was removed in the last update.
  return [t('menu.pause.resume'), t('menu.pause.save')];
}
