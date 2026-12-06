# Launch Kit — `@eyeoverthink/sva-gate@2.1.1` (SLSA v1 Provenance Live)

- **npm:** https://www.npmjs.com/package/@eyeoverthink/sva-gate (`2.1.1`, `0` dependencies, SLSA v1 GitHub Actions Provenance)
- **GitHub:** https://github.com/eyeoverthink/sva-gate (`19/19` tests passing)
- **Live Browser Verifier:** https://eyeoverthink.github.io/sva-agentic-web/

---

## 1. Show HN Post
**Title:**
`Show HN: SVA-Gate – Zero-dependency streaming secret redaction & Ed25519 receipts for AI agents`

**URL:** `https://github.com/eyeoverthink/sva-gate`

**First Comment:**
> Hi HN — I built `@eyeoverthink/sva-gate` after noticing two recurring gaps in AI agent / MCP setups:
>
> 1. **Split-token secret leaks:** Standard regex redactors miss API keys, JWTs, PEM blocks, or emails when an LLM stream splits them across chunks (e.g., `"sk-ant-"` + `"api03-..."`). `StreamSealGuard` holds a tiny sliding tail buffer across token boundaries, seals secrets into typed placeholders (`⟦SECRET_1⟧`), and lets you restore exact originals locally via `SealSession.unseal(text, { strict: true })`.
> 2. **Unverifiable agent tool outputs:** `mintSvaEr1` / `evaluateSvaEr1` bind agent deliverables to RFC 6962 Merkle proofs + Ed25519 signatures verified strictly against caller-pinned `expectedPublicKeys` (rejecting small-order Ed25519 keys and unsigned receipts).
>
> It has **0 runtime dependencies**, runs in Node 22+ ESM (with TypeScript `.d.ts` + subpath exports), ships a built-in stdio MCP server (`npx -y @eyeoverthink/sva-gate mcp`), and publishes from GitHub Actions with SLSA v1 provenance. Feedback and adversarial test cases welcome!

---

## 2. Reddit Post (`r/node` / `r/typescript` / `r/LocalLLaMA`)
**Title:**
`Built a zero-dependency Node/TS SDK + MCP server that catches split-token API key leaks in LLM streams and signs agent outputs with Ed25519`

**Body:**
> If you stream LLM output or run MCP tools, naive regex redaction breaks the moment a secret splits across two chunks (`"sk-ant-"` in chunk 1, `"api03-..."` in chunk 2).
>
> I open-sourced `@eyeoverthink/sva-gate` (Apache-2.0, 0 dependencies, TypeScript types, SLSA v1 provenance on npm):
> - **`StreamSealGuard`:** Cross-token tail-buffered PII/secret membrane + linear-time detection + `unseal(text, { strict: true })`.
> - **Pinned Ed25519 + RFC 6962 Receipts:** `mintSvaEr1` / `evaluateSvaEr1` fail closed unless signed by a key in `expectedPublicKeys` (refuses small-order keys).
> - **Drop-in MCP Server:** `npx -y @eyeoverthink/sva-gate mcp` exposes 6 deterministic verification tools.
>
> Try the offline self-test: `npx @eyeoverthink/sva-gate self-test`
> Repo: https://github.com/eyeoverthink/sva-gate

---

## 3. `awesome-mcp-servers` PR Entry
Add under **Security**:
```markdown
- [@eyeoverthink/sva-gate](https://github.com/eyeoverthink/sva-gate) 📇 🏠 - Zero-dependency stdio MCP server & SDK for cross-token streaming PII/secret redaction (`StreamSealGuard`), prompt-injection scanning, pinned Ed25519 + RFC 6962 execution receipts (`SVA-ER/1`), and fail-closed `OPEG/1` gates.
```
