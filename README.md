# SVA Foundry (`v1.1.0`)

[![CI: ECS Schema & Dashboard Sync](https://github.com/eyeoverthink/sva-foundry/actions/workflows/ci.yml/badge.svg)](https://github.com/eyeoverthink/sva-foundry/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**Data-Driven Entity-Component System (ECS) Mission Hub** for EyeOverThink's post-`v1.0` engineering waves, verified engine modules, and systematic empirical audit of `1,130` local/VPS proof-of-concept HTML apps (`424` unique normalized titles).

- **Live Generated Mission Board:** [DASHBOARD.md](DASHBOARD.md)
- **Frozen Contest Isolation:** `#BuildHybridAI 2026` submission [`eyeoverthink/eyeoverthink-agency`](https://github.com/eyeoverthink/eyeoverthink-agency) (`7a07474`) is kept completely untouched during judging; `validate-ecs.mjs` enforces that no new build targets or mutates that repository.

---

## 1. Data-Driven ECS Architecture

Every hackathon target, reusable module, and VPS POC audit batch is modeled as pure JSON under `ecs/entities/` and validated mechanically by [validate-ecs.mjs](ecs/systems/validate-ecs.mjs) (zero external dependencies):

| Entity Kind | File Prefix | Required Components | Purpose |
| --- | --- | --- | --- |
| `hackathon` | `ecs/entities/hackathon-*.json` | `meta`, `rules`, `build_plan`, `submission` | Tracks official eligibility, deadlines, cash prizes (`$210,000` combined open eligible pools across Waves 1–4), sponsor SDK requirements, and live repo/demo links |
| `module` | `ecs/entities/module-*.json` | `identity`, `verification` | Tracks verified SVA building blocks (`@eyeoverthink/sva-gate`, `sva-standard`, `logic-chain-judge`, `trust-gated-ternary`, `qnx-sva-gate`, `sva-forge-guard`, `sva-agentic-web`) |
| `poc_batch` | `ecs/entities/poc-*.json` | `source`, `items[]` | Tracks live browser & code audits of existing HTML/JS POCs (`GREEN`, `YELLOW`, `RED`, `PENDING`) |

### Commands (< 1 second, zero dependencies)

```bash
npm run status   # Validate all ECS entities and regenerate DASHBOARD.md
npm run check    # Fail-closed verification that entities are valid and DASHBOARD.md is in sync
```

---

## 2. Hackathon Execution Status (`$210,000` Open Eligible Cash Pools)

Rules and eligibility verified directly against official Devpost listings:

- **Skipped (`INELIGIBLE`):** `AWS MSP AI Hackathon` (`$64,000`, Dec 11) — strictly requires employment/authorization at an AWS Partner Network (APN) company.
- **Wave 1 (`BUILT & LIVE` — Dec 15, 2026 · `$50,000`):** **QNX Global Hackathon** — [`eyeoverthink/qnx-sva-gate`](https://github.com/eyeoverthink/qnx-sva-gate) (`v1.0.0`, C99 + QNX SDP 8.0 `/dev/svagate` resource manager + live simulator at https://eyeoverthink.github.io/qnx-sva-gate/).
- **Wave 2 (`BUILT & LIVE` — Dec 22, 2026 · `$120,000`):** **Codegeist 2026 (Atlassian)** — [`eyeoverthink/sva-forge-guard`](https://github.com/eyeoverthink/sva-forge-guard) (`v1.0.1`, Atlassian Forge `nodejs22.x` + Rovo Agent + 5-tool MCP + `SEALED + QUARANTINED` simulator at https://eyeoverthink.github.io/sva-forge-guard/).
- **Wave 3 (`BUILT & LIVE` — Jan 11, 2027 · `$10,000` + Mozilla Otari credits):** **Open Agentic Web Challenge (Cognizant + MIT NANDA)** — [`eyeoverthink/sva-agentic-web`](https://github.com/eyeoverthink/sva-agentic-web) (`v1.0.0`, Cognizant MVP Profile 0.3 + MIT NANDA `AgentFacts` + Mozilla BYOK + `SVA-ER/1` & `AER-1` interop at https://eyeoverthink.github.io/sva-agentic-web/).
- **Wave 4 (`NEXT` — Jan 25, 2027 · `$30,000`):** **Twilio Voice AI Hackathon** — **`SVA Voice Shield`** (`StreamSealGuard` live call PII redaction + `SVA-ER/1` hang-up receipt).

---

## 3. VPS POC Triage Protocol (`GREEN` / `YELLOW` / `RED`)

From the `1,130` HTML files (`424` unique normalized apps across `150` prefixes) hosted on `https://fraymus-html-library.srv1944678.hstgr.cloud/`, every audited POC receives one strict empirical grade before entering any public project (Waves 1–3 audited 8 high-priority files via live browser DOM & network telemetry inspection — see [DASHBOARD.md](DASHBOARD.md)):

- **`GREEN`:** Sound math and reproducible execution (e.g., `FRAYNIX_EP3_OFFLINE`, `Real-Moe-Router-Trained`).
- **`YELLOW`:** Real CS/crypto/simulation core paired with fixable bugs, mocked file chrome, or decorative sci-fi copy (e.g., `Canary-Dead-Man-Switch`, `Wasm-My-Pocket-Frayvm`, `Anti_Tamper_Fraymus_V1`, `Fraymus-V6-Pheromone-Trails`).
- **`RED`:** Fabricated live feeds, non-existent execution claims, or mathematically invalid equations (e.g., `Nvd-Nist-Live-Api`, `Live-Cve-Feed-Wired`, `Fraymus-V8-Busy-Beaver`, `QUANTUM_PHI_HARMONIC_REPLICATION_EQUATIONS`). Archived privately only.

## License

Apache-2.0 — see [LICENSE](LICENSE).
