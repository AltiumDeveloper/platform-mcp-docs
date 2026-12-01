# AGENTS.md

This repository holds the Altium 365 MCP Server documentation. Each folder's README says what the folder is for and
the rules for it; read it before you change anything in that folder.

## The one rule

> **The introduction and the Quick Start are on Altium Developer Center; everything else goes to `content/`.**

The [overview](https://www.altium.com/documentation/altium-developer-center/altium-365/mcp) and the [Quick Start](https://www.altium.com/documentation/altium-developer-center/quick-starts/365-mcp) are maintained on the portal, not here. The reference links to them
and never repeats them, and they link into the reference: keep the links listed in `DEVELOPER_CENTER_INBOUND`
(`website/pages.cjs`) in step with the portal pages.

## Folders

| Folder | What it is for |
| --- | --- |
| [`content/`](content/README.md) | The reference site's pages, with their rules, source of truth and writing style |
| [`tools/`](tools/README.md) | Production's tool list, which the tool pages are checked against |
| [`website/`](website/README.md) | The site build and its checks |
| [`.agents/skills/`](.agents/skills/README.md) | Skills for agents working here, such as updating the tool pages |
| [`docs/`](docs/README.md) | Contributing, the security policy, open issues and working plans |

## Before you finish

`cd website && npm ci && npm test && npm run build` passes.
