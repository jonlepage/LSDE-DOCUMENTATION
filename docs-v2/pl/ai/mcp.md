---
title: "MCP"
description: "Podłączanie Claude Code, Cursor lub innego agenta MCP do otwartego projektu: instalacja, zapisy i bezpieczeństwo."
outline: [2, 3]
verified: "2.9.1"
---

# MCP

Agent MCP, taki jak Claude Code lub Cursor, pracuje w otwartym projekcie: odczytuje, tworzy, ustawia i tłumaczy.

## Instalacja {#setup}

Dodaj serwer do pliku `.mcp.json` w katalogu głównym projektu gry:

```json
{
  "mcpServers": {
    "lsde": {
      "command": "npx",
      "args": ["-y", "@lsde/mcp-server@2"]
    }
  }
}
```

Uruchom ponownie agenta przy otwartym LSDE. `@2` wskazuje LSDE 2; `@1` pozostaje wersją dla LSDE 1.

| Narzędzie | Rola |
|---|---|
| `lsde_describe_capabilities` | Wymienia narzędzia; lista pochodzi z otwartego LSDE, nie z pakietu |
| `lsde_connection_status` | Mówi, dlaczego nie pojawia się żadne narzędzie: LSDE zamknięty, most wyłączony, licencja |

## Zapisy {#writes}

| Akcja agenta | Skutek |
|---|---|
| Odczyt | Nic się nie zmienia |
| Struktura: klucze, karty, sceny, ustawienia | Zapisuje w otwartym projekcie; plik na dysku zmienia się przy zapisie |
| Tekst gry | Staje się propozycją do zaakceptowania. Zobacz [Oczekujące zmiany](/pl/translation/pending-changes) |
| Eksport, generowanie głosu | Zapisuje na dysku lub zużywa płatne wywołanie |

Każde wywołanie jest sygnalizowane komunikatem w prawym dolnym rogu: <Ui i18n="toast.mcpReads" en="Assistant — read">Asystent — odczyt</Ui>, <Ui i18n="toast.mcpWritesProject" en="Assistant — project changed">Asystent — projekt zmieniony</Ui>, <Ui i18n="toast.mcpProposes" en="Assistant — changes to review">Asystent — zmiany do zatwierdzenia</Ui>, <Ui i18n="toast.mcpSpends" en="Assistant — paid generation">Asystent — płatne generowanie</Ui>.

Zamknięcie projektu bez zapisania cofa wszystko, co agent zapisał od ostatniego zapisu.

Generowanie całej sceny opisuje strona [Generowanie scen](/pl/scenes/sequence-generation).

## Ustawienia mostu {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">Ustawienia aplikacji</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">Ogólne</Ui>:

| Ustawienie | Domyślnie | Działanie |
|---|---|---|
| <Ui i18n="appSettings.mcpBridgeOpen" en="Open the bridge port">Otwórz port mostu</Ui> | zaznaczone | Po odznaczeniu żaden agent nie ma dostępu do projektu |
| <Ui i18n="appSettings.mcpBridgePort" en="Port">Port</Ui> | 9225 | Agent wykrywa go sam |
| <Ui i18n="appSettings.mcpBridgeFollow" en="Follow the agent">Śledź agenta</Ui> | | Każda zmiana otwiera ekran, którego dotyczy, z wyjątkiem czasu wpisywania |

## Bezpieczeństwo {#security}

- Most nasłuchuje tylko na tym komputerze.
- 32-bajtowy token, losowany przy każdym uruchomieniu, jest zapisywany w `~/.lsde/mcp-bridge.json`.
- Żądanie pochodzące z przeglądarki jest odrzucane.
- Most wchodzi w skład planów Professional, Enterprise i Education oraz okresu próbnego. Zobacz [Licencja](/pl/getting-started/license).

## Powiązane strony {#related}

<PageCards pages="translation/pending-changes scenes/sequence-generation integration/deep-links ai/llm-providers getting-started/license" />
