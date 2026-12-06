# Devpost Master Submission Checklist (`$336,000` Open Cash Pools)

All 8 eligible hackathon codebases, tests, CI workflows, and live interactive GitHub Pages simulators are built, verified, and green.

## Submission Queue & Deadlines

| Wave | Hackathon | Deadline | Eligible Cash Pool | Repository | Live Interactive URL | Screenshot Ready | Status |
| :---: | --- | --- | ---: | --- | --- | --- | --- |
| **8** | **Zyrelyx Global AI Hackathon** | **Dec 6, 2026** | **\$15,000** | [eyeoverthink/ecs-app](https://github.com/eyeoverthink/ecs-app) (`v1.0.1`) | [https://eyeoverthink.github.io/ecs-app/](https://eyeoverthink.github.io/ecs-app/) | Built & Live 4-Tab QA Verified | Code + CI + Pages + SLSA npm Ready (Video + Submit tomorrow) |
| **6** | **Reddit’s Game of the Day** | **Dec 8, 2026** | **\$35,000** | [eyeoverthink/reddit-daily-gate](https://github.com/eyeoverthink/reddit-daily-gate) (`v1.0.0`) | [https://eyeoverthink.github.io/reddit-daily-gate/](https://eyeoverthink.github.io/reddit-daily-gate/) | Built & Live QA Verified | **SUBMITTED** ([Devpost](https://devpost.com/software/daily-gate-5x5-circuit-defusal)) |
| **1** | **QNX Global Hackathon** | **Dec 15, 2026** | **\$50,000** (+ \$3.5k Codelab) | [eyeoverthink/qnx-sva-gate](https://github.com/eyeoverthink/qnx-sva-gate) (`v1.0.0`) | [https://eyeoverthink.github.io/qnx-sva-gate/](https://eyeoverthink.github.io/qnx-sva-gate/) | [`wave-1-qnx-sva-gate.png`](./screenshots/wave-1-qnx-sva-gate.png) | Code + CI + Pages + Codelab Ready |
| **2** | **Codegeist 2026 (Atlassian)** | **Dec 22, 2026** | **\$120,000** | [eyeoverthink/sva-forge-guard](https://github.com/eyeoverthink/sva-forge-guard) (`v1.0.1`) | [https://eyeoverthink.github.io/sva-forge-guard/](https://eyeoverthink.github.io/sva-forge-guard/) | [`wave-2-sva-forge-guard.png`](./screenshots/wave-2-sva-forge-guard.png) | Code + CI + Pages Ready (`forge deploy` next) |
| **3** | **Open Agentic Web Challenge** | **Jan 11, 2027** | **\$10,000** (+ Mozilla Otari) | [eyeoverthink/sva-agentic-web](https://github.com/eyeoverthink/sva-agentic-web) (`v1.0.0`) | [https://eyeoverthink.github.io/sva-agentic-web/](https://eyeoverthink.github.io/sva-agentic-web/) | [`wave-3-sva-agentic-web.png`](./screenshots/wave-3-sva-agentic-web.png) | Code + CI + Live Node + PR #146 MERGED |
| **4** | **Twilio Voice AI Hackathon** | **Jan 25, 2027** | **\$30,000** | [eyeoverthink/sva-voice-shield](https://github.com/eyeoverthink/sva-voice-shield) (`v1.0.0`) | [https://eyeoverthink.github.io/sva-voice-shield/](https://eyeoverthink.github.io/sva-voice-shield/) | [`wave-4-sva-voice-shield.png`](./screenshots/wave-4-sva-voice-shield.png) | Code + CI + Pages Ready (Host + Twilio Number next) |
| **5** | **Cloud9 × JetBrains "Sky's The Limit"** | **Jan 12, 2027** | **\$25,000** (+ GDC Trip) | [eyeoverthink/c9-sky-bound-arena](https://github.com/eyeoverthink/c9-sky-bound-arena) (`v1.0.0`) | [https://eyeoverthink.github.io/c9-sky-bound-arena/](https://eyeoverthink.github.io/c9-sky-bound-arena/) | Built & Offline Playable | Code + CI + Pages + `JETBRAINS_WORKFLOW.md` Ready |
| **7** | **Build with AI - PICO Space Program** | **Feb 1, 2027** | **\$51,000** | [eyeoverthink/pico-spatial-gate](https://github.com/eyeoverthink/pico-spatial-gate) (`v1.0.0`) | [https://eyeoverthink.github.io/pico-spatial-gate/](https://eyeoverthink.github.io/pico-spatial-gate/) | Built & Live 3D QA Verified | Code + Kotlin Android + CI + Pages + `AGENTIC_WORKFLOW.md` Ready (APK + Emulator video next) |

## Open-Source Dependency Disclosure

- Every project explicitly discloses its open-source dependency on `@eyeoverthink/sva-gate@1.0.0` (Apache-2.0) in its `README.md`, deployment guide, simulator footer, and Devpost submission text.
- Frozen `#BuildHybridAI 2026` submission [`eyeoverthink/eyeoverthink-agency`](https://github.com/eyeoverthink/eyeoverthink-agency) (`7a07474`) remains completely isolated and untouched.

## Human-Action Steps Per Kit

- **Wave 1 ([wave-1-qnx-global-2026.md](./wave-1-qnx-global-2026.md)):** Record `<3m` walkthrough of `qnx-sva-gate` (simulator + C99 tests + `CODELAB.md`), upload screenshots, submit to *Best Codelab* bonus + main QNX track before Dec 15.
- **Wave 2 ([wave-2-codegeist-2026.md](./wave-2-codegeist-2026.md)):** Run `forge login && forge register && forge deploy && forge install` in your Atlassian tenant, record `<4m30s` Rovo/Jira/Simulator walkthrough, submit to *Apps for Software Teams* + *Best Agents (Rovo)* + *Best Atlassian MCP App* before Dec 22.
- **Wave 3 ([wave-3-open-agentic-web-2027.md](./wave-3-open-agentic-web-2027.md)):** Upstream discovery PR #146 is **MERGED** into `cognizant-ai-labs/agentic-web` `main` (`c670081c4b15610d68901e3ff648e5ae03ad7e6f`, https://github.com/cognizant-ai-labs/agentic-web/pull/146) — record **`<2m` human-narrated live browser video** (strict requirement: no AI voiceover; show live `https://eyeoverthink.github.io/sva-agentic-web/`), and submit before Jan 11.
- **Wave 4 ([wave-4-twilio-voice-ai-2027.md](./wave-4-twilio-voice-ai-2027.md)):** Claim the `$25` Twilio promo credit, wire `POST /twiml` + `wss://.../ws` on a live HTTPS host + Twilio phone number, record `<3m` live phone call + `SVA-ER/1` receipt check, submit to Track 1 (*Voice AI Agent*) before Jan 25.
- **Wave 5 ([wave-5-cloud9-jetbrains-2027.md](./wave-5-cloud9-jetbrains-2027.md)):** Open `c9-sky-bound-arena` in JetBrains WebStorm/Rider, record `<3m` walkthrough (manual WASD/Space + Autopilot + `8x8` scouting heatmap + Ed25519 anti-cheat block), submit to *Event Mini Game* + *Best AI-Powered Workflow Story* before Jan 12, 2027.
- **Wave 6 ([wave-6-reddit-game-of-day-2026.md](./wave-6-reddit-game-of-day-2026.md)):** Run `npx devvit login && npx devvit upload && npx devvit playtest r/<your-test-subreddit>` (do NOT submit for public App Review), paste your app listing + live Reddit demo post URL into Devpost before **Dec 8, 2026 @ 6:00pm PST**.
