# Devpost Submission Kit — Wave 4: Twilio Voice AI Hackathon (`Jan 25, 2027`)

- **Target Pool:** **\$30,000** (**Track 1: The Voice AI Agent** — `\$7,500` 1st / `\$3,000` 2nd)
- **Repository:** https://github.com/eyeoverthink/sva-voice-shield (`v1.0.0`, Apache-2.0)
- **Live Interactive Browser Simulator:** https://eyeoverthink.github.io/sva-voice-shield/

---

## Pre-Submission Live Phone Deployment Checklist

1. Claim the Twilio hackathon **\$25 promo credit** from the Devpost Resources tab.
2. Deploy `npm start` (`server/index.mjs`) behind HTTPS/WSS (e.g., Render, Fly.io, Cloud Run, or ngrok with `PUBLIC_WS_URL=wss://<host>/ws` and optional `OPENAI_API_KEY`).
3. Configure your Twilio phone number's **Voice & Fax** webhook (`HTTP POST`) to `https://<your-host>/twiml`.
4. Place a live test call to verify `<ConversationRelay>` WS turn handling and retrieve your call's signed compliance receipt at `https://<your-host>/receipts/<CallSid>`.

---

## Copy-Paste Devpost Form Fields

### Project Name
`SVA Voice Shield — Spoken-PII Firewall & Compliance Receipts for Twilio ConversationRelay`

### Tagline
`Seal spoken SSNs/cards live & mint SVA-ER/1 receipts on hang-up`

### Track
- **Track 1: The Voice AI Agent**

### What It Does
Voice AI phone agents routinely ingest callers' E.164 phone numbers, spoken Social Security numbers (`"one two three..."`), dictated email addresses, and payment card digits — sending raw PII directly to third-party LLM providers and server logs. `SVA Voice Shield` sits directly on the Twilio `<ConversationRelay>` WebSocket loop (`POST /twiml` + `/ws`):
1. **Setup Boundary (`setup`):** Immediately seals caller/callee E.164 numbers (`⟦PHONE_1⟧`) before any transcript reaches an LLM.
2. **Spoken-Word ASR Normalizer + Streaming Membrane (`prompt`):** Converts spoken digit sequences (`"one two three four five six seven eight nine"` → `123-45-6789`) and dictated emails (`"alice dot smith at example dot com"`) into canonical formats, strips hidden stego characters, seals SSNs/Luhn cards/API keys across token chunks via `StreamSealGuard`, and quarantines prompt-injection phrases inside `<untrusted>`.
3. **Outbound TTS Leak Guard (`text`) & Barge-In Support (`interrupt`):** Audits every LLM response token before sending `{ type: "text", token }` to Twilio TTS (replacing accidental PII echoes with `[REDACTED FOR CALL PRIVACY]`) and halts response streaming cleanly on caller barge-in.
4. **Zero-PII Compliance Receipt (`end` -> `GET /receipts/:callSid`):** Mints and self-verifies an Ed25519 + RFC 6962 Merkle **`SVA-ER/1` + `OPEG/1`** audit receipt containing zero raw caller PII.

### Open-Source Dependency Disclosure
- Built on **`@eyeoverthink/sva-gate@^1.0.0`** (`Apache-2.0`, `https://www.npmjs.com/package/@eyeoverthink/sva-gate`) and `ws`, both disclosed in `README.md` and `DEPLOY-TWILIO.md`.

### Built With
`twilio`, `conversation-relay`, `twiml`, `websockets`, `nodejs22`, `webcrypto`, `ed25519`, `sva-gate`

---

## Timed Demo Script (`< 2:45` Video)

1. **`0:00–0:40` — Real-World Voice Risk & Live Call / Simulator:** Open `https://eyeoverthink.github.io/sva-voice-shield/` (and/or dial your live Twilio number).
2. **`0:40–1:30` — Live Call Walkthrough (`setup` -> `prompt` with Spoken SSN & Card):** Show E.164 redaction, spoken `"one two three..."` normalization to `⟦SSN_1⟧`, Luhn card `⟦CARD_1⟧`, and `<untrusted>` quarantine (`SEALED + QUARANTINED`).
3. **`1:30–2:15` — Barge-In `interrupt` & Hang-Up Receipt:** Trigger `interrupt`, hang up (`end`), and show `GET /receipts/<CallSid>` + WebCrypto Ed25519 signature verification (`zeroRawPiiVerified: true`), plus outbound TTS leak blocking (`BLOCK`).
4. **`2:15–2:40` — Code & Automated WebSocket Test Proof:** Run `npm test` showing live localhost ConversationRelay WebSocket roundtrip + `evaluateOpeg1` pass.
