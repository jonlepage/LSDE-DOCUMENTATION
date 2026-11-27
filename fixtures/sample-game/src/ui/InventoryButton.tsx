// Code de jeu fictif, lu par le scanner de code pendant les captures. Il n'est jamais exécuté.
import { t } from '../i18n';

export function InventoryButton(props: { onOpen: () => void }) {
  return (
    <button title="Open the inventory" onClick={props.onOpen}>
      Inventory
    </button>
  );
}

export function SwordLabel() {
  return <span>{t('sword.name')}</span>;
}
