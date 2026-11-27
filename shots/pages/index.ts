// index.ts — les pages qui ont des captures. Une page = un fichier, nommé comme son slug.
//
// `project` dit dans quel état LSDE doit être avant la première capture : la démo ouverte (le cas
// courant), ou aucun projet, pour les pages qui montrent l'écran d'accueil.

import type { Shot } from '../capture.ts';
import { KEYS_TREE_SHOTS } from './keys-tree.ts';
import { WELCOME_SCREEN_SHOTS } from './welcome-screen.ts';
import { PROJECT_FILE_SHOTS } from './project-file.ts';
import { WORKSPACE_SHOTS } from './workspace.ts';
import { FIRST_PROJECT_SHOTS } from './first-project.ts';
import { INSTALLATION_SHOTS } from './installation.ts';
import { KEY_NAMING_SHOTS } from './key-naming.ts';
import { DIALOG_EDITOR_SHOTS } from './dialog-editor.ts';
import { PROPERTIES_SHOTS } from './properties.ts';
import { SUGGESTIONS_SHOTS } from './suggestions.ts';
import { VARIABLES_SHOTS } from './variables.ts';
import { CONTEXTS_SHOTS } from './contexts.ts';
import { NOTES_SHOTS } from './notes.ts';
import { KEY_SUMMARY_SHOTS } from './key-summary.ts';
import { SEARCH_REPLACE_SHOTS } from './search-replace.ts';
import { TEXT_HISTORY_SHOTS } from './text-history.ts';
import { BLUEPRINTS_SHOTS } from './blueprints.ts';
import { BLUEPRINT_READER_SHOTS } from './blueprint-reader.ts';
import { SEQUENCE_GENERATION_SHOTS } from './sequence-generation.ts';
import { GRAPH_EXPORT_SHOTS } from './graph-export.ts';
import { LOCALIZATION_SHOTS } from './localization.ts';
import { TRANSLATION_STATUS_SHOTS } from './translation-status.ts';
import { CROSS_LANGUAGE_CHECKS_SHOTS } from './cross-language-checks.ts';
import { PENDING_CHANGES_SHOTS } from './pending-changes.ts';
import { TRANSLATE_WITH_LLM_SHOTS } from './translate-with-llm.ts';
import { CODE_SCAN_SHOTS } from './code-scan.ts';
import { VOICES_SHOTS } from './voices.ts';
import { LIPSYNC_SHOTS } from './lipsync.ts';
import { LLM_PROVIDERS_SHOTS } from './llm-providers.ts';
import { LLM_TASKS_SHOTS } from './llm-tasks.ts';
import { ASSISTANT_SHOTS } from './assistant.ts';
import { EVENT_LOG_SHOTS } from './event-log.ts';
import { APP_SETTINGS_SHOTS, PROJECT_SETTINGS_SHOTS } from './settings-overview.ts';

export interface PageShots {
  readonly project: 'demo' | 'none';
  readonly shots: readonly Shot[];
}

export const PAGES: Record<string, PageShots> = {
  'keys-tree': { project: 'demo', shots: KEYS_TREE_SHOTS },
  'welcome-screen': { project: 'none', shots: WELCOME_SCREEN_SHOTS },
  'project-file': { project: 'demo', shots: PROJECT_FILE_SHOTS },
  workspace: { project: 'demo', shots: WORKSPACE_SHOTS },
  'first-project': { project: 'none', shots: FIRST_PROJECT_SHOTS },
  installation: { project: 'demo', shots: INSTALLATION_SHOTS },
  'key-naming': { project: 'demo', shots: KEY_NAMING_SHOTS },
  'dialog-editor': { project: 'demo', shots: DIALOG_EDITOR_SHOTS },
  properties: { project: 'demo', shots: PROPERTIES_SHOTS },
  suggestions: { project: 'demo', shots: SUGGESTIONS_SHOTS },
  variables: { project: 'demo', shots: VARIABLES_SHOTS },
  contexts: { project: 'demo', shots: CONTEXTS_SHOTS },
  notes: { project: 'demo', shots: NOTES_SHOTS },
  'key-summary': { project: 'demo', shots: KEY_SUMMARY_SHOTS },
  'search-replace': { project: 'demo', shots: SEARCH_REPLACE_SHOTS },
  'text-history': { project: 'demo', shots: TEXT_HISTORY_SHOTS },
  blueprints: { project: 'demo', shots: BLUEPRINTS_SHOTS },
  'blueprint-reader': { project: 'demo', shots: BLUEPRINT_READER_SHOTS },
  'sequence-generation': { project: 'demo', shots: SEQUENCE_GENERATION_SHOTS },
  'graph-export': { project: 'demo', shots: GRAPH_EXPORT_SHOTS },
  localization: { project: 'demo', shots: LOCALIZATION_SHOTS },
  'translation-status': { project: 'demo', shots: TRANSLATION_STATUS_SHOTS },
  'cross-language-checks': { project: 'demo', shots: CROSS_LANGUAGE_CHECKS_SHOTS },
  'pending-changes': { project: 'demo', shots: PENDING_CHANGES_SHOTS },
  'translate-with-llm': { project: 'demo', shots: TRANSLATE_WITH_LLM_SHOTS },
  'code-scan': { project: 'demo', shots: CODE_SCAN_SHOTS },
  voices: { project: 'demo', shots: VOICES_SHOTS },
  lipsync: { project: 'demo', shots: LIPSYNC_SHOTS },
  'llm-providers': { project: 'demo', shots: LLM_PROVIDERS_SHOTS },
  'llm-tasks': { project: 'demo', shots: LLM_TASKS_SHOTS },
  assistant: { project: 'demo', shots: ASSISTANT_SHOTS },
  'event-log': { project: 'demo', shots: EVENT_LOG_SHOTS },
  'project-settings': { project: 'demo', shots: PROJECT_SETTINGS_SHOTS },
  'app-settings': { project: 'demo', shots: APP_SETTINGS_SHOTS },
};
