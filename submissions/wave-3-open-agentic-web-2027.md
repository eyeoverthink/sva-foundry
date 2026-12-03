# Devpost Submission Kit — Wave 3: Open Agentic Web Challenge (`Jan 11, 2027`)

- **Target Pool:** **\$10,000** + **Mozilla Otari Credits**
- **Repository:** https://github.com/eyeoverthink/sva-agentic-web (`v1.0.0`, Apache-2.0)
- **Live Open Agentic Web URL:** https://eyeoverthink.github.io/sva-agentic-web/
- **Public Machine-Readable Artifacts:**
  - `https://eyeoverthink.github.io/sva-agentic-web/agent-manifest.json`
  - `https://eyeoverthink.github.io/sva-agentic-web/sva_verifier_hub.network.json`
  - `https://eyeoverthink.github.io/sva-agentic-web/links.json`
  - `https://eyeoverthink.github.io/sva-agentic-web/.well-known/agent-card.json`

---

## Crucial Contest Rules Reminder
- **Video Limit:** Strictly **under 2 minutes** (`< 2:00`).
- **Human Narrator Rule:** Must feature YOU speaking/explaining the project live in the browser (do NOT use AI-generated video or AI TTS voiceover!).

---

## Copy-Paste Devpost Form Fields

### Project Name
`SVA Open Agentic Web Node — Verifiable MVP Profile 0.3 & NANDA Trust Hub`

### Tagline
`In-browser multi-agent verifier for MVP 0.3, NANDA & BYOK`

### What It Does
`SVA Open Agentic Web Node` publishes a fully conformant, publicly inspectable **Open Agentic Web MVP Profile 0.3** website and browser runtime that brings cryptographic execution verification (`SVA-ER/1` + IETF `AER-1` v0.4), privacy/stego quarantine, and epistemic claim auditing (`SVA-JEV/1`) directly to interoperable agent websites:
1. **Declarative Agent Network (`sva_verifier_hub`):** Publishes `agent-manifest.json`, portable JSON Neuro SAN graph (`trust_coordinator` → `privacy_sentinel`, `receipt_arbiter`, `epistemic_judge`), `links.json`, and an A2A + **MIT NANDA `AgentFacts`** card at `.well-known/agent-card.json` (preserved on GitHub Pages via `.nojekyll`).
2. **Mozilla-Aligned Pluggable Inference / Origin-Only BYOK:** Defaults to zero-network local deterministic verification and lets visitors save OpenAI-compatible or **Mozilla Otari-compatible** BYOK profiles strictly in origin-scoped `localStorage` (`inference.key_disclosed_to_peers: false`).
3. **Human-Owned Irreversible Actions & `sly_data` Isolation:** Enforces explicit in-page human approval before minting signed WebCrypto Ed25519 `SVA-ER/1` attestations (`effect: "irreversible"`), scrubs private context (`visitor_byok_key`, `private_ssn`) on peer handoff, and passes all MVP Section 6 negative checks (cycle detection, over-budget hops, malformed JSON, denied origins).
4. **Companion 5-Tool Stdio MCP Server (`mcp/oaw-sva-mcp.mjs`).**

### Open-Source Dependency Disclosure
- Uses our open-source Apache-2.0 library **`@eyeoverthink/sva-gate@^1.0.0`** (`https://www.npmjs.com/package/@eyeoverthink/sva-gate`) cleanly disclosed in `README.md` and `agent-manifest.json`.

### Built With
`open-agentic-web`, `neuro-san`, `nanda-agentfacts`, `a2a`, `mozilla-otari`, `webcrypto`, `mcp`, `sva-gate`

---

## Optional Community PR Row (`cognizant-ai-labs/agentic-web` -> `docs/agentic_websites.md`)
```markdown
| SVA Open Agentic Web Node | Cryptographic verification hub (privacy sealing, SVA-ER/1 & AER-1 receipts, SVA-JEV/1 claim judge) | https://eyeoverthink.github.io/sva-agentic-web/ | https://github.com/eyeoverthink/sva-agentic-web |
```

---

## Timed Human-Narrated Demo Script (`1:45` — Strictly Under `2:00`)

1. **`0:00–0:20` (On Camera / Screen Share):** *"Hi, I'm [Name], and this is SVA Open Agentic Web Node live on GitHub Pages. Notice the top banner automatically fetches and validates `agent-manifest.json`, our portable JSON network, `links.json`, and our `.well-known/agent-card.json` MIT NANDA AgentFacts card."*
2. **`0:20–0:45`:** Click **`1. Run 3-Agent Graph`** → point out PII/stego sealing inside `<untrusted>`, WebCrypto Ed25519 receipt minting, and `SVA-JEV/1` grounding in one pass with zero backend servers.
3. **`0:45–1:15`:** Click **`2b. Verify IETF AER-1 v0.4`** (`PASS`), then **`3. Propose Irreversible Attestation`** → highlight the yellow human confirmation box proving the runtime owns confirmation (`Approve & Sign Attestation`).
4. **`1:15–1:45`:** Click **`4. Peer Consent & sly_data Scrub`** (showing `visitor_byok_key` withheld from peers) and **`5. Section 6 Attack Suite`** (blocking cycles, hop budgets, and denied origins fail-closed). Wrap up!
