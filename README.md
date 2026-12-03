# SVA Foundry (`v1.0.0`)

[![CI: ECS Schema & Dashboard Sync](https://github.com/eyeoverthink/sva-foundry/actions/workflows/ci.yml/badge.svg)](https://github.com/eyeoverthink/sva-foundry/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**Data-Driven Entity-Component System (ECS) Mission Hub** for EyeOverThink's post-`v1.0` engineering waves, verified engine modules, and systematic audit of `1,130` local/VPS proof-of-concept HTML apps (`424` unique normalized titles).

- **Live Generated Mission Board:** [DASHBOARD.md](DASHBOARD.md)
- **Frozen Contest Isolation:** `#BuildHybridAI 2026` submission [`eyeoverthink/eyeoverthink-agency`](https://github.com/eyeoverthink/eyeoverthink-agency) (`7a07474`) is kept completely untouched during judging; `validate-ecs.mjs` enforces that no new build targets or mutates that repository.

---

## 1. Data-Driven ECS Architecture

Instead of ad-hoc notes, every target, module, and audit batch is modeled as pure JSON under `ecs/entities/` and validated mechanically by `ecs/systems/validate-ecs.mjs` (zero external dependencies):

| Entity Kind | File Prefix | Required Components | Purpose |
| --- | --- | --- | --- |
| `hackathon` | `ecs/entities/hackathon-*.json` | `meta`, `rules`, `build_plan`, `submission` | Tracks official eligibility, deadlines, cash prizes (`$210,000` combined open eligible pools across Waves 1–4), sponsor SDK requirements, and fresh repo links |
| `module` | `ecs/entities/module-*.json` | `identity`, `verification` | Tracks verified SVA building blocks (`@eyeoverthink/sva-gate`, `sva-standard`, `logic-chain-judge`, `trust-gated-ternary`) plus salvaged components under repair (`vsa-hdc-16k`, `compiler-repair`) |
| `poc_batch` | `ecs/entities/poc-*.json` | `source`, `items[]` | Tracks systematic audits of existing HTML/JS POCs (`GREEN`, `YELLOW`, `RED`, `PENDING`) |

### Commands (< 1 second, zero dependencies)

```bash
npm run status   # Validate all ECS entities and regenerate DASHBOARD.md
npm run check    # Fail-closed verification that entities are valid and DASHBOARD.md is in sync
```

---

## 2. Active Hackathon Queue (`$210,000` Open Eligible Cash Pools)

Rules and eligibility verified directly against official Devpost listings (`2026-12-03`):

- **Skipped (`INELIGIBLE`):** `AWS MSP AI Hackathon` (`$64,000`, Dec 11) — strictly requires employment/authorization at an AWS Partner Network (APN) company.
- **Wave 1 (`Dec 15, 2026` · `$50,000`):** **QNX Global Hackathon** — open worldwide (QEMU & Host Tooling accepted, free `QNX Everywhere` SDP 8.0, no physical hardware required). Build: **`QNX-SVA-Gate`**.
- **Wave 2 (`Dec 22, 2026` · `$120,000`):** **Codegeist 2026 (Atlassian)** — open worldwide (Atlassian Forge + Jira/Confluence/Rovo/MCP). Build: **`SVA-Forge Guard`** consuming `@eyeoverthink/sva-gate@1.0.0`.
- **Wave 3 (`Jan 11, 2027` · `$10,000`):** **Open Agentic Web Challenge (Cognizant + MIT NANDA)** — open worldwide. Build: **`SVA Open Agentic Web Node`** (`SVA-ER/1` + IETF `AER-1` + `SVA-JEV/1`).
- **Wave 4 (`Jan 25, 2027` · `$30,000`):** **Twilio Voice AI Hackathon** — open worldwide, low competition (~637 entrants). Build: **`SVA Voice Shield`** (`StreamSealGuard` live call PII redaction + `SVA-ER/1` hang-up receipt).

---

## 3. VPS POC Triage Protocol (`GREEN` / `YELLOW` / `RED`)

From the `1,130` HTML files (`424` unique normalized apps) indexed on `https://fraymus-html-library.srv1944678.hstgr.cloud/`, every audited POC receives one strict empirical grade before entering any public project:

- **`GREEN`:** Sound math and reproducible execution matching independent checks (ready for reuse or promotion).
- **`YELLOW`:** Real CS/engineering core (e.g., 16k-D integer MAP-VSA accumulator, compiler-guided repair, ER-graph bytecode IR, fail-closed pre-verify guard) paired with a fixable bug or over-claimed constant/label (e.g., `sin()` 10-bit PRNG seed, missing `0x20` length header, `frac(v*phi) >= 0.618` Weyl check, hardcoded `phi^75` seal). Repair + benchmark first, then promote.
- **`RED`:** Mathematically invalid claim (e.g., smooth real-ratio `T(p,n)` trig equations claiming `"RSA-65536 in 6.06s"`). Archived privately only; never shipped alongside real cryptographic/verification engineering.

## License

Apache-2.0 — see [LICENSE](LICENSE).
