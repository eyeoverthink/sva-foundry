# Devpost Submission Kit — Wave 8: Zyrelyx Global AI Hackathon (`Dec 6, 2026 @ 9:00pm PST`)

- **Target Pool:** **\$15,000 cash** (Students only — eligible as full-time SFSU student, individual entry)
- **Hackathon URL:** https://zyrelyx-global-ai-hackathon.devpost.com/
- **Repository:** https://github.com/eyeoverthink/ecs-app (`v1.0.1`, Apache-2.0)
- **Live Interactive Deployment:** https://eyeoverthink.github.io/ecs-app/
- **Published npm Package (SLSA v1 Provenance):** https://www.npmjs.com/package/@eyeoverthink/ecs-app

---

## Copy-Paste Devpost Form Fields

### Project Name
`ECS App Studio: Local-First Full-Stack Runtime & MCP Control Plane for AI Agents`

### Tagline
`One-command local ECS runtime with persistent storage, SVA-Gate security, & MCP`

### Built With
`node.js`, `typescript`, `entity-component-system`, `mcp`, `json-rpc-2.0`, `ed25519`, `scrypt`, `sva-gate`, `github-actions`, `slsa-provenance`

### Full 7-Section Copy-Paste Story
```markdown
## Inspiration
Non-technical designers and builders increasingly rely on AI agents to generate working apps—only to hit a cliff when those apps expire inside chat sandboxes or temp folders with no persistent storage, no auth, no security boundary, and no way for third-party agents (Claude Code, Codex, Cursor) to safely inspect or extend them. We built **ECS App Studio (`@eyeoverthink/ecs-app`)** to give AI-built apps a permanent, local-first full-stack home in a single command (`npx @eyeoverthink/ecs-app`).

## What it does
Instead of wiring 15 boilerplate frameworks, **ECS App Studio** composes every core full-stack capability as a live-toggleable **Entity–Component–System (ECS)** component inside one local Node.js runtime:
1. **Persistent ECS Storage (`storage`):** Atomically persists entities and schemas to `.ecs-app/world.json` (swappable to Postgres) so user apps never expire like chat artifacts.
2. **Salted Scrypt Auth (`auth`):** Local session token issuance and role guards (`admin`/`editor`/`viewer`) using `crypto.scryptSync` + constant-time `timingSafeEqual`.
3. **Fail-Closed AI Security & Receipts (`security`):** Powered by [`@eyeoverthink/sva-gate`](https://glama.ai/mcp/servers/eyeoverthink/sva-gate) (graded **A · 4.7/5.0 TDQS** on Glama with **5/5** Disambiguation, Naming Consistency, and Tool Count, published to the **Official MCP Registry** as `io.github.eyeoverthink/sva-gate`, and verified with **0** open CodeQL alerts): `StreamSealGuard` catches split-token API keys, PII, DOB/MRN, and bank accounts across streaming chunks, `scanInjection()` quarantines prompt/Unicode/bracket-tag injections fail-closed, and every entity/file mutation mints a pinned Ed25519 `SVA-ER/1` receipt.
4. **Sandboxed File Browser & Portable Export (`workspace`):** Lists/reads/writes workspace files with strict `path.resolve` traversal containment and exports portable `ECS-APP/1` JSON snapshots.
5. **Third-Party Agent MCP Server (`mcp`):** `npx -y @eyeoverthink/ecs-app mcp` exposes 5 stdio JSON-RPC 2.0 tools (`ecs_list_entities`, `ecs_upsert_entity`, `ecs_toggle_component`, `ecs_read_file`, `ecs_help`) for Claude Code, Codex, and Cursor.
6. **Live Schema-Aware Help Agent (`helpAgent`):** Inspects active ECS components, entities, and signed receipts in real time to guide designers inside the app.

## How we built it
- **Core ECS Runtime (`src/ecs-world.js`):** Pure Node 22+ ESM with a single audited runtime dependency (`@eyeoverthink/sva-gate@^2.1.1`, `0` vulnerabilities).
- **Dual-Mode Studio UI (`docs/index.html`):** Runs directly against the live local Node HTTP server (`src/server.js`) when launched via `npx @eyeoverthink/ecs-app`, and automatically falls back to an offline `localStorage` interactive preview on GitHub Pages (`https://eyeoverthink.github.io/ecs-app/`).
- **Stdio MCP Server (`src/mcp.js`) & CLI (`bin/ecs-app.js`):** Exposes `start` and `mcp` subcommands with full TypeScript `.d.ts` definitions (`src/index.d.ts`).
- **Automated Verification & SLSA v1 Provenance:** Verified via `node --test` (`4/4` suites covering disk persistence reload, salted scrypt auth + `../` path-traversal rejection, split-token `StreamSealGuard` + pinned Ed25519 receipts, live HTTP server, and 5-tool MCP server), CI, live 4-tab browser QA, and published to npm via GitHub Actions OIDC Trusted Publishing with SLSA v1 Sigstore provenance.

## Challenges we ran into
- **Dual-Mode Live vs. Static Preview:** Making the exact same `docs/index.html` UI operate cleanly both against `http://127.0.0.1:4173/api/*` in local Node mode and as a zero-backend interactive preview on GitHub Pages without JS console errors.
- **Fail-Closed Security by Default:** Ensuring path-traversal attempts (`../outside.txt`) throw immediately, split-token secrets (`"sk-ant-"` + `"api03-..."`) are sealed before egress, and every mutation produces a verifiable Ed25519 receipt pinned to the runtime's public key.

## Accomplishments that we're proud of
- Shipped a working, installable full-stack CLI + HTTP Studio + 5-tool MCP server (`16.0 kB` npm tarball, `0` vulnerabilities) published with **SLSA v1 GitHub Actions provenance** (`@eyeoverthink/ecs-app@1.0.1`).
- Its underlying zero-dependency security and receipt engine (`@eyeoverthink/sva-gate`) earned an **A (`4.7/5.0`) TDQS rating on Glama** (`5/5` Disambiguation, `5/5` Naming Consistency, `5/5` Tool Count), passed **0 open CodeQL alerts**, and is live on the **Official MCP Registry** (`io.github.eyeoverthink/sva-gate`).
- Verified end-to-end across automated Node tests (`4/4` pass), GitHub Actions CI, and live 4-tab browser QA (`0` JS exceptions, `0` third-party hosts).

## What we learned
- Modeling full-stack primitives (Storage, Auth, Security, Workspace, MCP, Help Agent) as composable ECS components makes it dramatically easier for both human designers and external MCP agents to reason about, toggle, and audit an application.

## What's next for ECS App Studio
- Drop-in Postgres / SQLite storage adapters alongside the zero-setup JSON store.
- One-click static & container export bundles with pre-wired `@eyeoverthink/sva-gate` middleware.
- Multi-agent live collaboration over MCP with per-agent Ed25519 key pinning.
```

---

## Timed Demo Script (`< 3:00` Screen Recording)
1. **`0:00–0:35` — The Problem & Live Studio:** Open `https://eyeoverthink.github.io/ecs-app/` (or run `npx @eyeoverthink/ecs-app` on `http://127.0.0.1:4173`). Show the 6 toggleable ECS components.
2. **`0:35–1:25` — Persistent Entities + SVA-Gate Security:** Create `landing-hero`, switch to Tab 2 (`Security & Auth`), click **Seal Secrets & Scan Injection** (`sk-ant-...` → `⟦SECRET_1⟧`, `clean: true`), and sign in (`role: admin`).
3. **`1:25–2:10` — Workspace Export & In-App Help Agent + MCP:** Switch to Tab 3 (export `ECS-APP/1` snapshot) and Tab 4 (ask the live Help Agent about MCP; show the 5-line MCP config).
4. **`2:10–2:45` — Engineering Depth & Provenance:** Run `npm test` (`4/4` pass) in terminal and show `@eyeoverthink/ecs-app@1.0.1` live on npmjs.org with the **GitHub Actions SLSA v1 provenance** badge.
