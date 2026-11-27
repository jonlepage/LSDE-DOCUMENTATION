// Code de jeu fictif, lu par le scanner de code pendant les captures. Il n'est jamais exécuté.
import { t } from '../i18n';

export function drawHud(health: number, stamina: number, gold: number): string[] {
  return [
    `${t('hud.health')}: ${health}`,
    `${t('hud.stamina', 'Stamina')}: ${stamina}`,
    t('hud.gold', { count: gold }),
  ];
}

export function describeItem(itemId: string): string {
  return t(`${itemId}.description`);
}
