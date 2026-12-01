# Contributing

Thanks for improving the Altium 365 MCP Server documentation. Read [AGENTS.md](../AGENTS.md) first: it says where
each kind of content goes, and each folder's README has the rules for that folder.

## In short

- **Introduction and quick start** are the [overview](https://www.altium.com/documentation/altium-developer-center/altium-365/mcp) and the [Quick Start](https://www.altium.com/documentation/altium-developer-center/quick-starts/365-mcp) on Altium Developer
  Center, maintained on the portal. Link to them; don't repeat them here.
- **Everything else** is in [`content/`](../content/) and is published on the reference site. A new page is listed
  in [`website/pages.cjs`](../website/pages.cjs).
- **Page URLs never change**, because the Developer Center pages link to them.

## Preview and check

To preview and check your change, see [`website/`](../website/README.md).

## Pull requests

- Use [Conventional Commits](https://www.conventionalcommits.org/) where practical (`docs(tools): …`, `fix(website): …`).
- A PR is ready when `npm test` and `npm run build` pass. CI runs both.
- If a change moves or renames a page or heading the Developer Center pages link to (`DEVELOPER_CENTER_INBOUND` in
  `website/pages.cjs`), say so in the PR description: the portal pages need updating too.

## Reporting problems

Open an issue for a mistake in the documentation. For a problem with the MCP Server itself, use the
channels in [SECURITY.md](SECURITY.md) for security issues, and Altium support for everything else.
