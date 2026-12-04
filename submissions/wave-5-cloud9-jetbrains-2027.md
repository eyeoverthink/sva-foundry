# Devpost Submission Kit — Wave 5: Cloud9 × JetBrains "Sky's The Limit" Hackathon (`Jan 12, 2027`)

- **Target Pool:** **\$25,000** cash + all-expenses-paid GDC trip (+ Cloud9 merch & JetBrains subscriptions)
- **Repository:** https://github.com/eyeoverthink/c9-sky-bound-arena (`v1.0.0`, Apache-2.0)
- **Live Playable Booth Demo:** https://eyeoverthink.github.io/c9-sky-bound-arena/
- **JetBrains Workflow Story:** https://github.com/eyeoverthink/c9-sky-bound-arena/blob/main/docs/JETBRAINS_WORKFLOW.md

---

## Copy-Paste Devpost Form Fields

### Project Name
`Cloud9 Sky-Bound Arena — Verifiable Event Mini Game & Scouting Heatmap`

### Tagline (`<= 60 chars` / short hook)
`60Hz booth arcade with 8x8 scouting & Ed25519 receipts`

### Track / Bonus Selection
- **Category 3:** **Event Mini Game**
- **Bonus Category:** **Best AI-Powered Workflow Story** ([JETBRAINS_WORKFLOW.md](https://github.com/eyeoverthink/c9-sky-bound-arena/blob/main/docs/JETBRAINS_WORKFLOW.md))

### Inspiration
Event booth leaderboards at live esports LANs (like Cloud9 activations) are notoriously vulnerable to browser DevTools score tampering, while arcade mini-games rarely give coaches/scouts useful movement analytics. We built **Cloud9 Sky-Bound Arena**: a snappy 60Hz Cloud9-themed reflex mini-game that streams every match into an **8×8 spatial scouting heatmap** and seals each player's final score + heatmap digest under a WebCrypto **Ed25519** signature so forged high scores fail closed instantly.

### What It Does
1. **60Hz Deterministic Containment Arena (`src/arena-engine.js`):** Mulberry32 seeded arcade loop playable via Keyboard (`WASD` / Arrows / `Space` dash) or Mouse, enforcing strict arena wall containment (`outOfBoundsCount === 0`) with combo multipliers (`1x–8x`) and 3 shield lives.
2. **Instant 10-Second Autopilot Mode (`simulateAutopilotRun(600)`):** Reproducible seeded steering & hazard-evasion bot for instant booth demos and automated CI verification.
3. **8×8 Spatial Scouting Telemetry Heatmap:** Records zone occupancy ticks per match and hashes the `Uint32Array(64)` heatmap into SHA-256.
4. **Anti-Cheat WebCrypto Ed25519 Booth Receipts:** Signs `{ score, maxCombo, gemsCollected, heatmapSha256 }` and provides a 1-click **Test Forged Score (`+99,999`)** button demonstrating instant fail-closed rejection.

### How We Built It (JetBrains + AI Workflow)
Engineered as zero-dependency standard ES modules in JetBrains WebStorm / Rider with native `node --test` test runners (`test/arena.test.js`), deterministic physics assertions (`outOfBoundsCount === 0`), and JetBrains Junie-assisted test/UI iteration across dual-OS CI (`ubuntu-latest` + `windows-latest`) and zero-external GitHub Pages deployment.

### Open-Source Dependency Disclosure
Architecture reuses design patterns and primitives from EyeOverThink's Apache-2.0 repositories: **`@eyeoverthink/boundary-box-sdk`** (`v2.0.0`) and **`@eyeoverthink/sva-gate@1.0.0`** (`https://www.npmjs.com/package/@eyeoverthink/sva-gate`). Runtime dependencies: **0**.

### Built With
`javascript`, `html5-canvas`, `webcrypto`, `ed25519`, `sha-256`, `deterministic-physics`, `jetbrains-webstorm`, `jetbrains-junie`, `github-pages`

---

## Timed Demo Script (`< 3:00` Screen Recording)

1. **`0:00–0:35` — Event Booth Mini Game:** Open `https://eyeoverthink.github.io/c9-sky-bound-arena/` (show Cloud9 #00AEEF canvas, `0` external calls). Fly manually with WASD/Mouse + Space dash collecting Blue Buff, Kotlin Prisms, and Clutch Orbs.
2. **`0:35–1:25` — Live 8×8 Scouting Heatmap & Autopilot:** Click `Run 10s Autopilot Demo` (`9001` seed) and highlight the live `8×8` spatial occupancy heatmap updating alongside `OOB = 0`.
3. **`1:25–2:15` — Ed25519 Anti-Cheat Booth Leaderboard:** Click `Seal Verified Booth Score (Ed25519)` -> show `ED-FX:...` verified receipt, then click `Test Forged Score (BLOCK)` showing `+99,999` score tampering rejected fail-closed.
4. **`2:15–2:45` — JetBrains Workflow & Tests:** Show `test/arena.test.js` (`4/4 PASS`) in JetBrains IDE and summarize `JETBRAINS_WORKFLOW.md`.
