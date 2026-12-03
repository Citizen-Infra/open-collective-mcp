
## 2026-06-28 — updateSocialLinks fix + API-sync audit
- **Done:** Fixed oc-update-social-links 400 (selection set queried id/nested socialLinks, but updateSocialLinks returns [SocialLink!]; now selects type/url) — 5f8131a, verified live. Filed #9 (sync MCP with OC API: drift audit + coverage + lockfile/tests/codegen). Used the fix to set the GitHub social link on My Community and de-em-dash 8 CIBC OC projects.
- **Decisions:** none.
- **State:** master clean + pushed; package-lock.json untracked (commit candidate per #9).
- **Next:** #9 audit (introspect all queries against the live schema, add a CI schema check).

## 2026-08-02 — SDK v2 and the session layer
- **Done:** #12 closed via PR #13 (SDK v2, 106 insertions / 288 deletions) and PR #14 (19 inputSchema wraps). Transport moved to createMcpHandler + createMcpExpressApp + serveStdio.
- **Decisions:** deleted the session map rather than keeping d5af93d's TTL+LRU fix — with no sessions there is nothing to bound. That fix had patched a 50MB→2.3GB leak three weeks earlier; the migration makes the bug class impossible and unpins the service from one replica.
- **State:** deployed, /health 200. Schema wrap verified by diffing emitted tools/list between builds — byte-identical, 19,390 bytes.
- **Next:** none. DNS-rebinding protection is off (0.0.0.0 + Bearer gate) and documented if it ever needs tightening.

## 2026-12-03 — Dependabot fix and the Node 18 regression
- **Done:** reviewed and merged OpenCode's #16 (MCP SDK server 2.4.0 / node 2.1.2 / express 2.0.2 + lock refresh): all 56 alerts closed (#15). It broke every new session in production (`crypto is not defined`): Nixpacks built on Node 18 because `package.json` had no `engines`. #17 pinned `engines.node >=22`; verified `initialize` on four protocol versions and a fresh `oc-list-projects`.
- **Decisions:** fix forward, not roll back; pre-merge checks must compare the Railway build's Node version with the packages' `engines` (local checks ran on Node 24).
- **State:** live on `121d295`; later moved to Railway IaC by OpenCode (step 5 of claude-config#182, Node 24).
- **Next:** none.
