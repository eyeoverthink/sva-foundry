# Devpost Submission Kit — Wave 6: Reddit’s Game of the Day Hackathon (`Dec 8, 2026 @ 6:00pm PST`)

- **Target Pool:** **\$35,000** (`\$15,000` Best Daily Game + `\$6,000` Best Ported Daily Game + `10 × \$1,000` Honorable Mentions)
- **Hackathon URL:** https://redditgameofday2026.devpost.com/
- **Devvit App Listing (`v0.0.2`):** https://developers.reddit.com/apps/ioverthk-daily-gate
- **Live Test Subreddit:** https://www.reddit.com/r/ioverthk_daily_ga_dev
- **Repository:** https://github.com/eyeoverthink/reddit-daily-gate (`v1.0.0`, Apache-2.0)
- **Live Playable Mirror:** https://eyeoverthink.github.io/reddit-daily-gate/

---

## Copy-Paste Devpost Form Fields

### Project Name
`Daily Gate: 5x5 Circuit Defusal`

### Tagline
`One UTC-seeded 5x5 circuit puzzle every day — clear in Par moves & share your proof grid`

### What It Does
- **Same Daily Puzzle for All of Reddit:** Every UTC calendar day (`YYYY-MM-DD`) deterministically seeds a Mulberry32 generator to produce an identical 5×5 circuit board for every player.
- **Mathematically Guaranteed Par (5–7 Moves):** Boards are generated backward from the solved state over $\mathbb{F}_2$, guaranteeing every daily puzzle is solvable in `<= Par` moves.
- **Exact GF(2) Optimal Hint Solver:** Stuck after a few wrong taps? The symmetric-difference solver computes a guaranteed optimal next tap from any board state.
- **Spoiler-Free Reddit Comment Share Card + SHA-256 Run Proof:** One-click copy pastes your move count, Par status, emoji grid, and a 12-char WebCrypto `SHA-256` proof of your exact move sequence into subreddit comments.
- **Zero Dependencies & Instant Load:** Runs 100% client-side inside Devvit Web (`devvit.json` + `webroot/`) with zero external CDNs or backend latency.

---

## Human-Action Steps (Before Dec 8, 2026 @ 6:00pm PST)
1. **Do NOT submit for public App Review** before judging (per official rules — keep it uploaded & playtested privately).
2. Run inside `f:\eyeoverthink-sva\reddit-daily-gate`:
   ```powershell
   npx devvit login
   npx devvit upload
   npx devvit playtest r/<your-public-test-subreddit>
   ```
3. Paste your `developers.reddit.com/apps/{app-name}` link and your live test subreddit post URL into Devpost (optional `<1m` screen recording).
