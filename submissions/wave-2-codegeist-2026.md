# Devpost Submission Kit — Wave 2: Codegeist 2026 (`Dec 22, 2026`)

- **Target Pool:** **\$120,000** overall
  - **Main Category:** *Apps for Software Teams* (`$15,000` 1st / `$8,000` 2nd / `$5,000` 3rd)
  - **Bonus Prizes:** **Best Agents (Rovo)** (`$1,500`) + **Best Atlassian MCP App** (`$1,500`)
- **Repository:** https://github.com/eyeoverthink/sva-forge-guard (`v1.0.1`, Apache-2.0)
- **Live Zero-Backend Interactive Simulator:** https://eyeoverthink.github.io/sva-forge-guard/

---

## Pre-Submission Atlassian Forge Deployment Checklist

```bash
cd sva-forge-guard
npm install
npm run verify-manifest
npm test
# Ensure local Node satisfies @forge/cli (^22.23.4 || ^24.22.1 || >=26.12.1)
forge login
forge register          # generates unique app.id in manifest.yml
forge deploy
forge install --product jira
forge install --product confluence
```

---

## Copy-Paste Devpost Form Fields

### Project Name
`SVA-Forge Guard — Fail-Closed Privacy, Receipt & Epistemic Gate for Jira, Rovo & MCP`

### Tagline
`Seal split-token Jira PII/stego, block hallucinated RFCs, & sign Rovo actions`

### What It Does
`SVA-Forge Guard` protects engineering teams using Jira, Confluence, Rovo Agents, and MCP coding assistants with three fail-closed verification layers defined in `manifest.yml` (`nodejs22.x`):
1. **Layer 1 (`seal-ticket-pii`):** Strips hidden Unicode steganographic injection carriers (zero-width, variation selectors, Unicode tags, bidi controls), seals API keys (`sk-ant-...`, `AKIA...`), SSNs, and emails across arbitrary token-chunk boundaries via `StreamSealGuard`, and wraps flagged tickets inside an `<untrusted>` `[SENTINEL WARNING]` quarantine envelope (`SEALED + QUARANTINED`).
2. **Layer 2 (`verify-execution-receipt` & `mint-action-receipt`):** Enforces `OPEG/1` `S4_COMMIT` gates over both `SVA-ER/1` (Ed25519 + RFC 6962 Merkle) and IETF `AER-1` v0.4 CI/CD execution receipts — rejecting ungrounded `DIRECT_INFERENCE` claims or 1-byte deliverable modifications fail-closed — and mints signed receipts for Rovo/Jira workflow verdicts.
3. **Layer 3 (`audit-rfc-with-judge`):** Uses `SVA-JEV/1` to require verbatim `>= 12`-char quotes from authoritative evidence ledgers, enforce planted-fake trap checks, and deterministically catch invented Jira ticket IDs / CVE numbers (`new_terms`) before an AI-drafted Confluence RFC ships.
4. **Companion 5-Tool Stdio MCP Server (`mcp/sva-forge-mcp.mjs`):** Runs alongside the Atlassian Remote MCP Server to bring these exact gates into IDE/agent workflows.

### Open-Source Dependency Disclosure
- Built on our published zero-dependency open-source npm package **`@eyeoverthink/sva-gate@^1.0.0`** (`Apache-2.0`, `https://www.npmjs.com/package/@eyeoverthink/sva-gate`, also disclosed in `README.md` and `DEPLOY-FORGE.md`).

### Built With
`atlassian-forge`, `rovo`, `jira`, `confluence`, `mcp`, `nodejs22`, `webcrypto`, `ed25519`, `sva-gate`

---

## Timed Demo Script (`< 4:30` YouTube Video)

1. **`0:00–0:45` — Jira / Rovo Problem & Live Simulator Intro:** Open `https://eyeoverthink.github.io/sva-forge-guard/`. Show hidden stego characters + real API key/SSN inside a Jira ticket.
2. **`0:45–1:40` — Click Scenario 1 (`SEALED + QUARANTINED`):** Show chunked secret/PII sealing, stego carrier removal, and the `<untrusted>` Sentinel envelope.
3. **`1:40–2:40` — Scenarios 2, 3, 4 & 4b:** Mint & verify real WebCrypto Ed25519 `SVA-ER/1` (`PASS`), trigger `DIRECT_INFERENCE` + 1-byte tamper (`BLOCK`), pass a grounded Confluence RFC (`PASS`), and reject invented `CVE-2026-99999` / `PROJ-8842` (`BLOCK`).
4. **`2:40–3:30` — Scenario 5 & Live Atlassian Jira Panel / Rovo Demo:** Run the 3-layer pipeline (`BLOCK_REVIEW` signed Jira audit comment) and show your installed Jira Issue Panel + Rovo Agent (`seal-ticket-pii` / `audit-rfc-with-judge`).
5. **`3:30–4:15` — Atlassian MCP Bonus (`mcp/sva-forge-mcp.mjs`):** Run `npm test` showing live child-process JSON-RPC 2.0 MCP roundtrip (`5 tools`) + `verify-manifest.mjs`.
