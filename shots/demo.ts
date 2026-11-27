// demo.ts — LE PROJET DE DÉMONSTRATION DES CAPTURES : « Ember Hollow », un petit jeu de rôle fictif.
//
// Il n'existe sur aucun disque. Le pont MCP crée un projet EN MÉMOIRE (l'enregistrer est un geste de
// la personne), donc chaque séance de captures le reconstruit d'ici, à l'identique : deux captures
// prises à un mois d'écart montrent les mêmes clés, les mêmes textes, les mêmes manques.
//
// IL GRANDIT AVEC LA DOCUMENTATION. Une page qui a besoin de montrer quelque chose (une note, une
// traduction approuvée, une scène) l'ajoute ici, et toutes les pages suivantes en profitent.
//
// L'interface de LSDE est en ANGLAIS sur toutes les captures, quelle que soit la langue de la page :
// ce sont les mêmes images pour les dix langues de la documentation. Le contenu du jeu l'est donc aussi.

import type { Lsde } from './lsde.ts';

export const DEMO_PROJECT_NAME = 'Ember Hollow';

/**
 * LES MOTS QUI N'APPARTIENNENT QU'À LA DÉMO : `npm run review` les refuse dans le texte des pages,
 * légendes et exemples compris. Les captures montrent la démo ; le texte doit valoir pour n'importe
 * quel projet. Un mot ajouté à la démo (personnage, lieu, réplique) s'ajoute ici.
 */
export const DEMO_WORDS: readonly string[] = [
  'Ember Hollow', 'blacksmith', 'innkeeper', 'hermit', 'rumour', 'greeting', 'farewell', 'haggle',
  'forgeron', 'aubergiste', 'ermite', 'moulin', 'lanterne', 'lanternes', 'forge', 'village',
  'sword', 'potion', 'Ember Blade', 'Healing Draught', 'bob', 'alice', 'chapter', 'npc',
  'Orla', 'Tomas', 'Wren', 'Hollow Woods', 'directions', 'apprentice', 'traveller', 'voyageur', 'voyageuse', 'viajero', 'viajera', 'idle mill', 'blades', 'sharpened', 'aiguiser',
  'chara01', 'chara02', 'chara03', 'item01', 'item02', 'loc01', 'loc02',
];

/** Langue de référence d'abord. */
const LOCALES = ['en', 'fr', 'es', 'ja'] as const;
type Locale = (typeof LOCALES)[number];
type Texts = Partial<Record<Locale, string>>;

/**
 * Les clés du jeu. Les traductions qui MANQUENT manquent exprès : l'arbre écrit sur la ligne les langues
 * qui n'ont pas de texte, et c'est un des états que la documentation doit montrer.
 */
const KEYS: Record<string, Texts> = {
  'ui.menu.main.start': { en: 'New Game', fr: 'Nouvelle partie', es: 'Nueva partida', ja: 'ニューゲーム' },
  'ui.menu.main.continue': { en: 'Continue', fr: 'Continuer', es: 'Continuar', ja: 'つづきから' },
  'ui.menu.main.options': { en: 'Options', fr: 'Options', es: 'Opciones', ja: 'オプション' },
  'ui.menu.main.quit': { en: 'Quit', fr: 'Quitter', es: 'Salir', ja: '終了' },
  'ui.menu.pause.resume': { en: 'Resume', fr: 'Reprendre', es: 'Reanudar' },
  'ui.menu.pause.save': { en: 'Save game', fr: 'Sauvegarder', es: 'Guardar partida' },
  'ui.hud.health': { en: 'Health', fr: 'Santé', es: 'Salud', ja: '体力' },
  'ui.hud.gold': { en: '{{count}} gold', fr: "{{count}} pièces d'or", es: '{{count}} de oro', ja: '{{count}}ゴールド' },
  'dialogue.village.blacksmith.greeting': {
    en: 'Back again? The forge is hot, so speak quickly.',
    fr: 'Encore toi ? La forge est chaude, alors parle vite.',
    es: '¿Otra vez tú? La forja está caliente, así que habla rápido.',
  },
  'dialogue.village.blacksmith.farewell': {
    en: 'Mind the sparks on your way out.',
    fr: 'Attention aux étincelles en sortant.',
    es: 'Cuidado con las chispas al salir.',
  },
  'dialogue.village.innkeeper.greeting': {
    en: 'A room, a meal, or a rumour? I have all three.',
    fr: "Une chambre, un repas ou une rumeur ? J'ai les trois.",
    es: '¿Una habitación, una comida o un rumor? Tengo los tres.',
    ja: '部屋か、食事か、それとも噂話か？全部あるよ。',
  },
  'dialogue.village.innkeeper.rumour': {
    en: 'They say the old mill turns at night, though nobody works it.',
    fr: 'On dit que le vieux moulin tourne la nuit, alors que personne ne le fait marcher.',
  },
  'dialogue.forest.hermit.warning': {
    en: 'Turn back before the lanterns go out.',
    fr: "Fais demi-tour avant que les lanternes s'éteignent.",
    es: 'Da la vuelta antes de que se apaguen los faroles.',
  },
  'items.sword.name': { en: 'Ember Blade', fr: 'Lame de braise', es: 'Hoja de brasa', ja: '残り火の剣' },
  'items.sword.description': {
    en: 'Forged in the village furnace. Still warm to the touch.',
    fr: 'Forgée dans le fourneau du village. Encore tiède au toucher.',
    es: 'Forjada en el horno de la aldea. Todavía tibia al tacto.',
  },
  'items.potion.name': { en: 'Healing Draught', fr: 'Potion de soin', es: 'Poción curativa', ja: '回復薬' },
  'items.potion.description': {
    en: 'Restores {{amount}} health.',
    fr: 'Rend {{amount}} points de santé.',
    es: 'Restaura {{amount}} de salud.',
    ja: '体力を{{amount}}回復する。',
  },
};

const NOTES = [
  {
    path: 'dialogue.village.blacksmith.greeting',
    body: 'Is the blacksmith this curt with everyone, or only with the player?',
    quote: 'speak quickly',
  },
];

/** Les propriétés qu'affichent les captures du panneau Propriétés (page writing/properties). */
export const PROPERTIES: readonly { path: string; values: Record<string, string> }[] = [
  { path: 'dialogue.village.blacksmith', values: { description: 'Gruff and impatient. Always busy at the anvil; speaks in short sentences.' } },
  { path: 'dialogue.village.blacksmith.greeting', values: { note: 'First line when the player walks in.' } },
];

/**
 * LES FICHES (page writing/variables). Les tags sont des IDENTIFIANTS (`chara01`), jamais le nom du
 * personnage : c'est ce que LSDE conseille, et la documentation montre la bonne pratique. Les emojis
 * s'écrivent par leur code : un caractère brut collé par l'outil d'écriture a déjà été remplacé par
 * un autre sans qu'on le voie.
 */
interface DemoCard {
  readonly label: string;
  readonly tags: readonly string[];
  readonly emoji: string;
  readonly note?: string;
  readonly llmDirective?: string;
  readonly fields?: Record<string, string | number>;
}
interface DemoCategory {
  readonly label: string;
  readonly role: 'characters' | 'places' | 'none';
  readonly fields: readonly { label: string; type: 'text' | 'longText' | 'number' }[];
  readonly cards: readonly DemoCard[];
}
const emoji = (codePoint: number): string => String.fromCodePoint(codePoint);

const CATEGORIES: readonly DemoCategory[] = [
  {
    label: 'Characters',
    role: 'characters',
    fields: [{ label: 'Age', type: 'number' }, { label: 'Occupation', type: 'text' }],
    cards: [
      {
        label: 'Orla', tags: ['chara01'], emoji: emoji(0x1f528),
        note: 'Lost her apprentice last winter. She hides her grief behind work.',
        llmDirective: 'Short, clipped sentences. Never says please.',
        fields: { Age: 46, Occupation: 'Blacksmith' },
      },
      {
        label: 'Tomas', tags: ['chara02'], emoji: emoji(0x1f37a),
        note: 'Knows every rumour in the valley and sells half of them.',
        llmDirective: 'Warm and talkative. Calls everyone "friend".',
        fields: { Age: 58, Occupation: 'Innkeeper' },
      },
      {
        label: 'Wren', tags: ['chara03'], emoji: emoji(0x1f3ee),
        note: 'Kept the lamps of the village before the woods took his sight.',
        llmDirective: 'Speaks in warnings. Never explains himself.',
        fields: { Age: 71, Occupation: 'Hermit' },
      },
    ],
  },
  {
    label: 'Items',
    role: 'none',
    fields: [{ label: 'Purpose', type: 'text' }],
    cards: [
      { label: 'Ember Blade', tags: ['item01'], emoji: emoji(0x1f525), fields: { Purpose: 'Reward for finishing the forge quest.' } },
      { label: 'Healing Draught', tags: ['item02'], emoji: emoji(0x1f9ea), fields: { Purpose: 'First item the player can buy.' } },
    ],
  },
  {
    label: 'Places',
    role: 'places',
    fields: [{ label: 'Atmosphere', type: 'text' }],
    cards: [
      { label: 'Village', tags: ['loc01'], emoji: emoji(0x1f3e0), fields: { Atmosphere: 'Smoke, hammering, gossip at the well.' } },
      { label: 'Hollow Woods', tags: ['loc02'], emoji: emoji(0x1f332), fields: { Atmosphere: 'Silent. Lanterns hang from dead trees.' } },
    ],
  },
];

/**
 * LES CLÉS VENUES APRÈS LA NAISSANCE DE LA DÉMO : une réplique qui cite deux fiches (page writing/variables),
 * un pluriel et un genre (page writing/contexts). Les variantes portent les affixes des groupes livrés
 * avec tout projet neuf : `_one`, `_many`, `_other`, `_male`, `_female`.
 */
const LATER_KEYS: Record<string, Texts> = {
  'dialogue.village.innkeeper.directions': {
    en: 'Ask {{@chara01}} about the {{item01}}. She works until dusk.',
    fr: 'Demande à {{@chara01}} pour la {{item01}}. Elle travaille jusqu’au soir.',
    es: 'Pregunta a {{@chara01}} por la {{item01}}. Trabaja hasta el anochecer.',
  },
  'ui.hud.gold_one': { en: '{{count}} gold coin', fr: '{{count}} pièce d’or', es: '{{count}} moneda de oro' },
  'ui.hud.gold_many': { fr: '{{count}} de pièces d’or', es: '{{count}} de monedas de oro' },
  'ui.hud.gold_other': { en: '{{count}} gold coins', fr: '{{count}} pièces d’or', es: '{{count}} monedas de oro', ja: '{{count}}ゴールド' },
  'dialogue.village.innkeeper.welcome': { en: 'Welcome, traveller.', fr: 'Bienvenue, voyageur.', es: 'Bienvenido, viajero.' },
  'dialogue.village.innkeeper.welcome_male': { en: 'Welcome, traveller.', fr: 'Bienvenue, voyageur.', es: 'Bienvenido, viajero.' },
  'dialogue.village.innkeeper.welcome_female': { en: 'Welcome, traveller.', fr: 'Bienvenue, voyageuse.', es: 'Bienvenida, viajera.' },
};

const LATER_PROPERTIES: readonly { path: string; values: Record<string, string> }[] = [
  { path: 'dialogue.village.innkeeper.rumour', values: { summary: 'An idle mill turns by itself at night.' } },
];

/**
 * CE QUE LA DÉMO A GAGNÉ APRÈS SA NAISSANCE : ajouté aussi à une démo déjà ouverte, pour ne pas
 * fermer l'instance à chaque page qui fait grandir la démo.
 */
async function ensureDemoGrowth(lsde: Lsde): Promise<void> {
  // Un résumé écrit à la main (page writing/key-summary) : aucun LLM n'est appelé pour la démo.
  await lsde.mcp('lsde_write_key_properties', { keys: LATER_PROPERTIES });
  const known = await lsde.mcp<{ unknownPaths: string[] }>('lsde_read_keys', { paths: Object.keys(LATER_KEYS) });
  if (known.unknownPaths.length > 0) {
    await lsde.mcp('lsde_create_keys', { keys: known.unknownPaths.map((path) => ({ path, text: LATER_KEYS[path] })) });
    await lsde.mcp('lsde_accept_text_changes', { everyNewKey: true });
  }
  // LES GROUPES DE CONTEXTE NOMMÉS EN ANGLAIS. La fenêtre « Create contexts… » affiche le nom ENREGISTRÉ
  // du groupe, qui naît en français, là où les réglages le traduisent (défaut signalé : 2.9.1,
  // contextVariants.view.ts). Le nommer en anglais garde les captures dans une seule langue.
  const englishGroupLabels: Record<string, string> = { gender: 'Gender', boolean: 'Boolean', plural: 'Plurals' };
  const groups = await lsde.mcp<{ groups: { id: string; label: string }[] }>('lsde_list_context_groups', {});
  const toRename = groups.groups.filter((group) => englishGroupLabels[group.id] !== undefined && group.label !== englishGroupLabels[group.id]);
  if (toRename.length > 0) {
    await lsde.mcp('lsde_update_context_groups', { groups: toRename.map((group) => ({ groupId: group.id, label: englishGroupLabels[group.id] })) });
  }
  const cards = await lsde.mcp<{ cards: unknown[] }>('lsde_list_variable_cards', {});
  if (cards.cards.length > 0) return;
  const created = await lsde.mcp<{ categories: { id: string; label: string }[] }>('lsde_create_variable_categories', {
    categories: CATEGORIES.map(({ label, role }) => ({ label, role })),
  });
  for (const category of CATEGORIES) {
    const id = created.categories.find((entry) => entry.label === category.label)?.id;
    if (id === undefined) throw new Error(`Catégorie absente de la réponse : ${category.label} — ${JSON.stringify(created).slice(0, 300)}`);
    await lsde.mcp('lsde_create_category_fields', { categoryId: id, fields: category.fields });
    await lsde.mcp('lsde_create_variable_cards', { categoryId: id, cards: category.cards });
  }
  await lsde.settle(500);
  await ensureDemoScene(lsde);
}

/**
 * LA SCÈNE DE LA DÉMO (pages scenes/*) : une réplique, un choix à deux options, deux réponses et une
 * note d'équipe. Les fiches sont retrouvées par leur nom : leurs identifiants dépendent de l'ordre de
 * création.
 */
const DEMO_SCENE = 'forge_visit';
async function ensureDemoScene(lsde: Lsde): Promise<void> {
  const scenes = await lsde.mcp<{ scenes: { scenePath: string }[] }>('lsde_list_scenes', {});
  if (scenes.scenes.some((scene) => scene.scenePath.endsWith(DEMO_SCENE))) return;
  const cards = await lsde.mcp<{ cards: { id: string; label: string }[] }>('lsde_list_variable_cards', {});
  const orla = cards.cards.find((card) => card.label === 'Orla')?.id;
  if (orla === undefined) throw new Error('La fiche Orla manque : la scène de la démo ne peut pas désigner qui parle.');
  const answer = await lsde.mcp<{ rejectedNodes: unknown[]; rejectedLinks: unknown[] }>('lsde_create_scene_graph', {
    sceneName: DEMO_SCENE,
    nodes: [
      { nodeId: 'ask', kind: 'dialog', isStart: true, actorCardIds: [orla], text: { en: 'Back again? Need something sharpened?', fr: 'Encore toi ? Quelque chose à aiguiser ?', es: '¿Otra vez tú? ¿Algo que afilar?' } },
      {
        nodeId: 'pick', kind: 'choice',
        options: [
          { optionId: 'blades', text: { en: 'Show me your blades.', fr: 'Montre-moi tes lames.', es: 'Enséñame tus espadas.' } },
          { optionId: 'leave', text: { en: 'Just passing by.', fr: 'Je ne fais que passer.', es: 'Solo estoy de paso.' } },
        ],
      },
      { nodeId: 'sell', kind: 'dialog', actorCardIds: [orla], text: { en: 'This one took me a week. Ten gold.', fr: 'Celle-ci m’a pris une semaine. Dix pièces d’or.', es: 'Esta me llevó una semana. Diez de oro.' } },
      { nodeId: 'dismiss', kind: 'dialog', actorCardIds: [orla], text: { en: 'Then pass faster. The forge is hot.', fr: 'Alors passe plus vite. La forge est chaude.', es: 'Entonces pasa más rápido. La forja está caliente.' } },
      { nodeId: 'why', kind: 'note', note: 'Orla is short with everyone since her apprentice left. She softens if the player asks about her work.' },
    ],
    links: [
      { fromNodeId: 'ask', toNodeId: 'pick' },
      { fromNodeId: 'pick', fromPort: 'blades', toNodeId: 'sell' },
      { fromNodeId: 'pick', fromPort: 'leave', toNodeId: 'dismiss' },
    ],
  });
  if (answer.rejectedNodes.length > 0 || answer.rejectedLinks.length > 0) throw new Error(`Scène de la démo refusée en partie : ${JSON.stringify(answer).slice(0, 600)}`);
  await lsde.mcp('lsde_accept_text_changes', { everyNewKey: true });
  const created = await lsde.mcp<{ scenes: { scenePath: string }[] }>('lsde_list_scenes', {});
  const path = created.scenes.find((scene) => scene.scenePath.endsWith(DEMO_SCENE))?.scenePath;
  if (path !== undefined) await lsde.mcp('lsde_arrange_scene', { scene: path, kind: 'flow' });
  await lsde.settle(800);
}

/** Relues par un humain : le crochet vert de l'éditeur. */
const APPROVED_PATHS = ['ui.menu.main.start', 'ui.menu.main.continue', 'ui.menu.main.options', 'ui.menu.main.quit'];

/** Le projet ouvert dans l'instance, ou `undefined` sur l'écran d'accueil. */
async function openProjectName(lsde: Lsde): Promise<string | undefined> {
  try {
    const identity = await lsde.mcp<{ name?: string }>('lsde_read_project_identity');
    return identity.name;
  } catch {
    return undefined;
  }
}

/** L'interface en anglais : un profil neuf démarre dans la langue du poste. */
async function switchInterfaceToEnglish(lsde: Lsde): Promise<void> {
  const isEnglish = await lsde.evaluate<boolean>('document.documentElement.lang.startsWith("en")');
  if (isEnglish) return;
  await lsde.click({ selector: '.welcomeLanguageRow[data-code="en"]' });
  await lsde.waitFor({ text: 'Demo project' });
}

/**
 * LES DISPOSITIONS D'USINE, NOMMÉES EN ANGLAIS. LSDE les crée au premier démarrage dans la langue du
 * moment, et un profil neuf démarre en français : les pastilles de l'entête disaient « É B V R » sur
 * des captures en anglais. « Restore the original layout » (menu View, projet ouvert) les refait dans
 * la langue courante — WRITE, BLUEPRINT, VOICE, SETTINGS — et remet l'espace de travail d'origine.
 */
async function restoreOriginalLayout(lsde: Lsde): Promise<void> {
  await lsde.click({ text: 'View' });
  await lsde.click({ text: 'Restore the original layout' });
  await lsde.click({ selector: '.modalFrame button', text: 'Restore' });
  await lsde.waitFor({ selector: '.layoutQuickItem[title="WRITE"]' });
  await lsde.settle(500);
}

/**
 * L'ÉCRAN D'ACCUEIL : ferme le projet ouvert sans l'enregistrer. Seulement la démo, qui ne vit qu'en
 * mémoire et se reconstruit en dix secondes ; un autre projet ouvert arrête la séance.
 */
export async function ensureNoProject(lsde: Lsde): Promise<void> {
  const current = await openProjectName(lsde);
  if (current === undefined) return;
  if (current !== DEMO_PROJECT_NAME) throw new Error(`Un autre projet est ouvert dans l'instance (« ${current} ») : je ne le ferme pas.`);
  await lsde.click({ text: 'File' });
  await lsde.click({ text: 'Close project' });
  await lsde.click({ selector: '.modalFrame button', text: "Don't save" });
  await lsde.waitFor({ selector: '.welcomeCards' });
  await lsde.settle(500);
}

/** Construit la démo si elle n'est pas déjà ouverte. Refuse de toucher à un autre projet. */
export async function ensureDemo(lsde: Lsde): Promise<void> {
  const current = await openProjectName(lsde);
  if (current === DEMO_PROJECT_NAME) {
    await ensureDemoGrowth(lsde);
    return;
  }
  if (current !== undefined) throw new Error(`Un autre projet est ouvert dans l'instance (« ${current} ») : je n'y touche pas.`);

  await switchInterfaceToEnglish(lsde);
  await lsde.mcp('lsde_create_project', {
    name: DEMO_PROJECT_NAME,
    note: 'Demo project of the LSDE documentation.',
    declaredLocales: [...LOCALES],
  });
  await restoreOriginalLayout(lsde);

  const roots = [...new Set(Object.keys(KEYS).map((path) => path.split('.')[0]))];
  // Le projet naît avec un espace de nom vide (« main ») : la démo range tout dans les siens.
  const listing = await lsde.mcp<{ entries: { path: string; isFolder: boolean }[] }>('lsde_list_keys', { includeFolders: true, limit: 300 });
  const bornWith = listing.entries.filter((entry) => entry.isFolder && !entry.path.includes('.')).map((entry) => entry.path);
  await lsde.mcp('lsde_create_keys', {
    keys: [
      ...roots.map((path) => ({ path, kind: 'folder' })),
      ...Object.entries(KEYS).map(([path, text]) => ({ path, text })),
    ],
  });
  await lsde.mcp('lsde_accept_text_changes', { everyNewKey: true });
  const strayNamespaces = bornWith.filter((name) => !roots.includes(name));
  if (strayNamespaces.length > 0) await lsde.mcp('lsde_delete_keys', { keys: strayNamespaces });
  await lsde.mcp('lsde_create_notes', { notes: NOTES });
  await lsde.mcp('lsde_write_key_properties', { keys: PROPERTIES });
  await lsde.mcp('lsde_write_translation_approvals', { approvals: APPROVED_PATHS.map((path) => ({ path })) });
  await ensureDemoGrowth(lsde);
  await lsde.settle(800);
}
