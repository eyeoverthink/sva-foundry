# Devpost Submission Kit — Wave 1: QNX Global Hackathon (`Dec 15, 2026`)

- **Target Pool:** **\$50,000** overall + **\$3,500 Best Codelab Bonus**
- **Repository:** https://github.com/eyeoverthink/qnx-sva-gate (`v1.0.0`, Apache-2.0)
- **Live Interactive Demo (Offline WebCrypto Simulator):** https://eyeoverthink.github.io/qnx-sva-gate/
- **Step-by-Step Codelab:** https://github.com/eyeoverthink/qnx-sva-gate/blob/main/CODELAB.md

---

## Copy-Paste Devpost Form Fields

### Project Name
`QNX-SVA-Gate: Safety-Critical Execution Gate & /dev/svagate Resource Manager`

### Tagline (`<= 60 chars` / short hook)
`Zero-malloc ISO C99 + QNX 8.0 /dev/svagate AI safety kernel`

### Track / Bonus Selection
- Main Track (QNX Global Hackathon)
- **Bonus Track:** **Best Codelab** (`CODELAB.md`)

### Inspiration
Autonomous vehicles, robotics, and medical controllers running on BlackBerry QNX RTOS cannot afford unverified AI-generated shell commands or unlogged actuation decisions. Even worse, LLM pipelines frequently mix real tool execution with ungrounded `DIRECT_INFERENCE` guesses. We built `QNX-SVA-Gate` to put a deterministic, zero-allocation ISO C99 safety gate inside a native QNX SDP 8.0 `/dev/svagate` POSIX resource manager and bind every approved or blocked command to an offline Ed25519 + RFC 6962 Merkle execution receipt.

### What It Does
1. **QNX Target Safety Kernel (`target/svagate_core.c`):** Pure ISO C99 policy engine with built-in FIPS 180-4 SHA-256 and **zero dynamic heap allocations (`malloc`)** on the command validation hot path. Checks canonical action policies and rejects unsafe or unauthorized commands (`EACCES`) deterministically in constant bounded time.
2. **QNX SDP 8.0 POSIX Resource Manager (`target/qnx_resmgr_svagate.c` / `#ifdef __QNX__`):** Registers `/dev/svagate` using standard QNX `iofunc_func_init` + `resmgr_attach`, returning `EACCES` at the POSIX open/write boundary when dangerous command tokens appear.
3. **Host Cryptographic Receipt Verifier (`host/qnx-sva-host.mjs`):** Mints and verifies `OPEG/1` (`S4_COMMIT`) + `SVA-ER/1` Ed25519 receipts over every gated command.
4. **Offline Interactive Judge Simulator (`docs/index.html`):** Runs WebCrypto Ed25519 + SHA-256 verification directly in any browser with zero backend or external CDN calls.
5. **Comprehensive Developer Codelab (`CODELAB.md`):** Step-by-step QNX Everywhere SDP 8.0 x86_64/aarch64 build + QEMU deployment walkthrough.

### Open-Source Dependency Disclosure
- Host-side verification tooling imports the zero-dependency Apache-2.0 package **`@eyeoverthink/sva-gate@1.0.0`** (`https://www.npmjs.com/package/@eyeoverthink/sva-gate`). The QNX C99 safety core has **zero third-party dependencies**.

### Built With
`c99`, `qnx-sdp-8.0`, `posix-resource-manager`, `sha-256`, `ed25519`, `node.js`, `webcrypto`, `sva-er-1`, `opeg-1`

---

## Timed Demo Script (`< 3:00` Screen Recording)

1. **`0:00–0:35` — The Problem & Live Simulator:** Open `https://eyeoverthink.github.io/qnx-sva-gate/`. Explain safety-critical AI command gating on QNX RTOS.
2. **`0:35–1:25` — Interactive Permit vs `EACCES` Block:** Run valid telemetry actuation (`PASS` + WebCrypto Ed25519 receipt), then submit an unsafe command and `DIRECT_INFERENCE` / 1-byte tamper (`EACCES` / `BLOCKED` fail-closed).
3. **`1:25–2:15` — C99 Target & QNX Resource Manager Walkthrough:** Show `target/svagate_core.c` (FIPS 180-4 SHA-256, 0 `malloc` hot path), run `ctest` / C unit tests (`7/7 PASS`), and run `host/qnx-sva-host.mjs` showing live C99 + Node Ed25519 receipt binding.
4. **`2:15–2:45` — Best Codelab Bonus (`CODELAB.md`):** Scroll `CODELAB.md` showing QNX Everywhere SDP 8.0 QEMU & hardware instructions and wrap up.
