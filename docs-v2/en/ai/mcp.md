---
title: "MCP"
description: "Connect Claude Code, Cursor or another MCP agent to the open project: installation, writes, security."
outline: [2, 3]
verified: "2.9.1"
---

# MCP

An MCP agent, such as Claude Code or Cursor, works in the open project: it reads, creates, configures and translates.

## Installation {#setup}

Add the server to the `.mcp.json` file, at the root of the game project:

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

Restart the agent, with LSDE open. `@2` targets LSDE 2; `@1` remains the one for LSDE 1.

| Tool | Role |
|---|---|
| `lsde_describe_capabilities` | Lists the tools; the list comes from the open LSDE, not from the package |
| `lsde_connection_status` | Says why no tool appears: LSDE closed, bridge turned off, license |

## Writes {#writes}

| Agent action | Effect |
|---|---|
| Read | Nothing changes |
| Structure: keys, cards, scenes, settings | Writes into the open project; the disk changes on save |
| Game text | Becomes a proposal to accept. See [Pending changes](/en/translation/pending-changes) |
| Export, generate a voice | Writes to disk, or spends a billed call |

Each call is announced by a message at the bottom right: <Ui i18n="toast.mcpReads">Assistant — read</Ui>, <Ui i18n="toast.mcpWritesProject">Assistant — project changed</Ui>, <Ui i18n="toast.mcpProposes">Assistant — changes to review</Ui>, <Ui i18n="toast.mcpSpends">Assistant — paid generation</Ui>.

Closing the project without saving undoes everything the agent has written since the last save.

For a whole scene, see [Scene generation](/en/scenes/sequence-generation).

## Bridge settings {#settings}

<Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="panel.appSettings.sectionGeneral">General</Ui>:

| Setting | Default | Effect |
|---|---|---|
| <Ui i18n="appSettings.mcpBridgeOpen">Open the bridge port</Ui> | checked | Unchecked, no agent reaches the project |
| <Ui i18n="appSettings.mcpBridgePort">Port</Ui> | 9225 | The agent discovers it on its own |
| <Ui i18n="appSettings.mcpBridgeFollow">Follow the agent</Ui> | | Each change opens the screen it touches, except while you type |

## Security {#security}

- The bridge listens only to the machine itself.
- A 32-byte token, drawn at each startup, is written to `~/.lsde/mcp-bridge.json`.
- A request coming from a browser is refused.
- The bridge is part of the Professional, Enterprise and Education plans, and of the trial. See [License](/en/getting-started/license).

## Related pages {#related}

<PageCards pages="translation/pending-changes scenes/sequence-generation integration/deep-links ai/llm-providers getting-started/license" />
