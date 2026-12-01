# Open issues

Things to confirm or follow up after the first publication. Page text states only what is known; the unknowns are
here.

## Before the first publication

1. **Live walkthrough.** The Claude and Claude Code steps in the Developer Center Quick Start match those clients' official documentation. Still to do with a production account against `https://mcp.altium.com`:
   - VS Code: the steps follow its current documentation, and 1.106 release notes confirm client ID metadata document
     sign-in. Confirm the **Add Server** flow and the sign-in in the product.
   - Whether a first sign-in needs anything from a workspace administrator.
2. **Single-workspace connections.** `content/security.md#restricting-a-connection-to-one-workspace` is written from the
   source. Walk through it with a real workspace: sign-in from Claude to `https://<workspace>.365.altium.com/svc/mcp`,
   the workspace list absent, a non-member refused.
3. **Page comments.** The site embeds giscus threads from the **Comments** discussion category. giscus reports it is
   not installed on this repository: install the [giscus app](https://github.com/apps/giscus) for it. Threads load for
   readers once the repository is public.

## Tool reference

4. **`a365_schematic_variantdiff_details` is documented ahead of production.** Production did not list it on
   2026-11-24. It is exempt in `tools/not-in-snapshot.json`, and `npm test` fails once a refreshed snapshot lists it: remove
   the entry then, or remove its row and changelog line if it does not ship.
