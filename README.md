# SVA Foundry (`v1.2.0`)

[![CI: ECS Schema & Dashboard Sync](https://github.com/eyeoverthink/sva-foundry/actions/workflows/ci.yml/badge.svg)](https://github.com/eyeoverthink/sva-foundry/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**Data-Driven Entity-Component System (ECS) Mission Hub** for EyeOverThink's post-`v1.0` engineering waves, verified engine modules, and systematic empirical audit of `1,130` local/VPS proof-of-concept HTML apps (`424` unique normalized titles).

- **Live Mission Control Web Hub:** https://eyeoverthink.github.io/sva-foundry/
- **Live Generated Mission Board:** [DASHBOARD.md](DASHBOARD.md)
- **Devpost Submission & Demo Kits (`$235,000` Pools):** [submissions/CHECKLIST.md](submissions/CHECKLIST.md)
- **Frozen Contest Isolation:** `#BuildHybridAI 2026` submission [`eyeoverthink/eyeoverthink-agency`](https://github.com/eyeoverthink/eyeoverthink-agency) (`7a07474`) is kept completely untouched during judging; `validate-ecs.mjs` enforces that no new build targets or mutates that repository.

---

## 1. Data-Driven ECS Architecture

Every hackathon target, reusable module, and VPS POC audit batch is modeled as pure JSON under `ecs/entities/` and validated mechanically by [validate-ecs.mjs](ecs/systems/validate-ecs.mjs) (zero external dependencies):

| Entity Kind | File Prefix | Required Components | Purpose |
| --- | --- | --- | --- |
| `hackathon` | `ecs/entities/hackathon-*.json` | `meta`, `rules`, `build_plan`, `submission` | Tracks official eligibility, deadlines, cash prizes (`$235,000` combined open eligible pools across Waves 1–5), sponsor SDK requirements, and live repo/demo links |
| `module` | `ecs/entities/module-*.json` | `identity`, `verification` | Tracks **22/22 GREEN** verified modules (`@eyeoverthink/sva-gate`, `sva-standard`, `logic-chain-judge`, `trust-gated-ternary`, `bayesian-lattice-core`, `vsa-hdc-16k` `v1.1`, `babel-ir-compiler`, `moe-router-micro`, `adversarial-hmac-suite`, `frayvm-isa`, `rigidbody-dna-sim`, `boundary-box-sdk` `v2.0`, `ecs-data-security-studio`, `ternary-delta-matmul`, `rosetta-cas-math`, `quantum-ep3-collider`, `emoji-wasm-coder`, `wasm-deflate-vault`, `c9-sky-bound-arena`, `sva-forge-guard`, `sva-agentic-web`, `sva-voice-shield`) |
| `poc_batch` | `ecs/entities/poc-*.json` | `source`, `items[]` | Tracks live browser & code audits of existing HTML/JS POCs (`GREEN`, `YELLOW`, `RED`, `PENDING`) |

### Commands (< 1 second, zero dependencies)

```bash
npm run status   # Validate all ECS entities and regenerate DASHBOARD.md
npm run check    # Fail-closed verification that entities are valid and DASHBOARD.md is in sync
```

---

## 2. All 5 Hackathon Waves Built & Verified (`$235,000` Open Eligible Cash Pools)

Rules and eligibility verified directly against official Devpost listings:

- **Skipped (`INELIGIBLE`):** `AWS MSP AI Hackathon` (`$64,000`, Dec 11) — strictly requires employment/authorization at an AWS Partner Network (APN) company.
- **Wave 1 (`BUILT & LIVE` — Dec 15, 2026 · `$50,000`):** **QNX Global Hackathon** — [`eyeoverthink/qnx-sva-gate`](https://github.com/eyeoverthink/qnx-sva-gate) (`v1.0.0`, C99 + QNX SDP 8.0 `/dev/svagate` resource manager + simulator at https://eyeoverthink.github.io/qnx-sva-gate/).
- **Wave 2 (`BUILT & LIVE` — Dec 22, 2026 · `$120,000`):** **Codegeist 2026 (Atlassian)** — [`eyeoverthink/sva-forge-guard`](https://github.com/eyeoverthink/sva-forge-guard) (`v1.0.1`, Atlassian Forge `nodejs22.x` + Rovo Agent + 5-tool MCP + simulator at https://eyeoverthink.github.io/sva-forge-guard/).
- **Wave 3 (`BUILT & LIVE` — Jan 11, 2027 · `$10,000` + Mozilla Otari credits):** **Open Agentic Web Challenge (Cognizant + MIT NANDA)** — [`eyeoverthink/sva-agentic-web`](https://github.com/eyeoverthink/sva-agentic-web) (`v1.0.0`, Cognizant MVP Profile 0.3 + MIT NANDA `AgentFacts` + Mozilla BYOK at https://eyeoverthink.github.io/sva-agentic-web/).
- **Wave 4 (`BUILT & LIVE` — Jan 25, 2027 · `$30,000`):** **Twilio Voice AI Hackathon** — [`eyeoverthink/sva-voice-shield`](https://github.com/eyeoverthink/sva-voice-shield) (`v1.0.0`, ConversationRelay WS/TwiML + spoken PII redactor + `SVA-ER/1` call compliance receipt at https://eyeoverthink.github.io/sva-voice-shield/).
- **Wave 5 (`BUILT & LIVE` — Jan 12, 2027 · `$25,000` + GDC Trip):** **Cloud9 × JetBrains "Sky's The Limit" Hackathon 2026** — [`eyeoverthink/c9-sky-bound-arena`](https://github.com/eyeoverthink/c9-sky-bound-arena) (`v1.0.0`, deterministic 60Hz booth mini-game + `8×8` scouting heatmap + Ed25519 anti-cheat receipts at https://eyeoverthink.github.io/c9-sky-bound-arena/).

---

## 3. VPS POC Triage & Salvaged Engineering (`GREEN` / `YELLOW` / `RED`)

- **`bayesian-lattice-core` (`GREEN`):** Hardened, zero-dependency Java 21+ evolution of `SentientCore.java` ([`eyeoverthink/bayesian-lattice-core`](https://github.com/eyeoverthink/bayesian-lattice-core)) with Welford variance, exact `long` timestamps, monotonic Beta variance oracle, and Java → Node `SVA-ER/1` verification.
- **VPS HTML Library (`1,130` files):** Systematic live-browser audit grades tracked across `Batch 01`–`Batch 10` (`72` triaged items, `0 PENDING`) in [DASHBOARD.md](DASHBOARD.md), [poc-vps-html-library.json](ecs/entities/poc-vps-html-library.json), [poc-vps-html-library-batch-02.json](ecs/entities/poc-vps-html-library-batch-02.json), [poc-vps-html-library-batch-03.json](ecs/entities/poc-vps-html-library-batch-03.json), [poc-vps-html-library-batch-04.json](ecs/entities/poc-vps-html-library-batch-04.json), [poc-vps-html-library-batch-05.json](ecs/entities/poc-vps-html-library-batch-05.json), [poc-vps-html-library-batch-06.json](ecs/entities/poc-vps-html-library-batch-06.json), [poc-vps-html-library-batch-07.json](ecs/entities/poc-vps-html-library-batch-07.json), [poc-vps-html-library-batch-08.json](ecs/entities/poc-vps-html-library-batch-08.json), [poc-vps-html-library-batch-09.json](ecs/entities/poc-vps-html-library-batch-09.json), and [poc-vps-html-library-batch-10.json](ecs/entities/poc-vps-html-library-batch-10.json).

## License

Apache-2.0 — see [LICENSE](LICENSE).

[![Sva Gate MCP server](https://mcprush.com/badge/sva-gate-mcp/card.svg)](https://mcprush.com/to/sva-gate-mcp?ref=badge)
