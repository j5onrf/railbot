<h1>
  <img alt="RailBot Logo" src="assets/railbot.svg" width="38" height="38" align="absmiddle" />
  RailBot
</h1>

<p>
  <a href="https://github.com/j5onrf/railbot/releases"><img src="https://shieldcn.dev/badge/version-v0.9.54.svg?variant=secondary" alt="Version"></a>
  <a href="https://github.com/j5onrf/railbot"><img src="https://shieldcn.dev/badge/Rust.svg?variant=branded&brand=rust" alt="Rust"></a>
  <a href="https://github.com/j5onrf/railbot/blob/main/LICENSE"><img src="https://shieldcn.dev/badge/license-MIT.svg?variant=secondary" alt="License"></a>
  <a href="https://j5onrf.github.io/railbot/"><img src="https://shieldcn.dev/badge/demo-live-22c55e.svg?variant=secondary" alt="Live Demo"></a>
</p>

<p>
  <strong>Fast Rust AI coding agent &amp; local LLM desktop/web harness built on <a href="https://github.com/j5onrf/rs-agent">rs-agent</a> — git-worktree agent swarms, parallel micro-bots, MCP, and Linux Bubblewrap sandboxing for GGUF (<code>llama.cpp</code>) and cloud models.</strong>
</p>

<p>
  <a href="https://j5onrf.github.io/railbot/">
    <img src="assets/banner.png" alt="RailBot — Rust AI coding agent and local LLM desktop interface" width="100%" />
  </a>
</p>

<details>
<summary><strong>Screenshots &amp; Themes (Click to view)</strong></summary>

**Chatgpt.json**
<img alt="screenshot-2026-12-15_11-13-01-1-default-rounded" src="https://github.com/user-attachments/assets/39a26f58-39b5-4a2c-8073-13fa2b08c944" />

**Aistudio.json**
<img alt="screenshot-2026-12-16_11-23-19-1-default-rounded" src="https://github.com/user-attachments/assets/c82eccbe-bc2e-4b8a-a21e-991e51531838" />

**Claude.json**
<img alt="screenshot-2026-12-16_11-38-21-1-default-rounded" src="https://github.com/user-attachments/assets/baa41bb5-02c4-43e5-983d-4299f4bbdf66" />

**Gemini.json**
<img alt="screenshot-2026-12-18_11-26-43-1-profile-1-rounded" src="https://github.com/user-attachments/assets/593f3010-20eb-4673-a452-5fccd19386e2" />

</details>

---

## Rescue on Stall

When an agent stalls after two rounds of repeated errors or duplicate calls:

- <img src="assets/icons/rescue-click.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**1-Click Rescue:** An inline button appears on stall to consult a cloud reviewer for that turn only.
- <img src="assets/icons/rescue-auto.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Auto-Escalate:** Set to **Auto** in profile settings to trigger the diagnostic step automatically.
- <img src="assets/icons/rescue-read.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Read-Only Diagnosis:** The cloud reviewer audits the workspace read-only and passes the fix back to the local model to continue.

---

## Swarm Deployment

Spin up isolated parallel agent teams in dedicated git worktrees:

- <img src="assets/icons/swarm-cmd.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Quick Launch (`/swarm`):** Run `/swarm`, `/swarm 4`, or `/swarm gem35 4` to open Swarm setup pre-filled with 2–20 agents and matching profiles.
- <img src="assets/icons/swarm-worktrees.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Isolated Worktrees:** One master repo plus parallel worker branches (`+ Fork` anytime), each running its own profile and diffs independently.
- <img src="assets/icons/swarm-merge.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Review &amp; Merge:** Inspect each worker's changes in isolation, then 1-click squash-merge, discard, or delete the whole swarm atomically.

---

## Footprint & Benchmarks

Built in Rust with a single embedded `ui.html` (`~391 KB`, zero bundler, zero external font/CDN requests) and `TCP_NODELAY` SSE streaming:

| Metric | Measured Result |
| :--- | :--- |
| **Idle Memory (`VmRSS` / `RssAnon`)** | **`7.98 MiB`** total RSS (`0.92 MiB` private heap, `6` threads) |
| **UI Serve (`GET /`, `391 KB`)** | **`0.25–1.49 ms`** (`0.62 ms` avg over loopback, `0` external network requests) |
| **Workspace State (`GET /api/state`)** | **`0.85–1.05 ms`** (`0.94 ms` avg across `12` projects × `100` files, `30`-run avg) |
| **Release Binary Size** | **`~7.8 MiB`** self-contained executable |

*Measured locally on Linux x86_64 against `target/release/railbot` in an isolated workspace.*

---

## Features

- <img src="assets/icons/feat-bin.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Self-Contained Binary:** The web and desktop interface (`ui.html`) is compiled directly into the executable (<1ms startup, zero external dependencies).
- <img src="assets/icons/feat-concurrent.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Autonomous Dispatch (`dsp`):** Built-in task queue and scheduler (`1h`, `6h`, `daily`) stored per workspace in `.rs/dispatch.json`. Run jobs live in center chat or headlessly in isolated background mode, batch-execute queued tasks sequentially with `▶ Dispatch All`, inspect live diffs, and sweep completed one-off runs with 2-click `Delete All`.
- <img src="assets/icons/feat-concurrent.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Swarm Git Worktrees (Multi-Agent):** Spin up isolated parallel git worktrees (`+ Fork`, `/swarm [profile] [2-20]`, or 1-click `Start Swarm (2..=20)`) linked to a master repo with dynamic `+`/`×` worker controls and profile inheritance. Run independent agent profiles concurrently on isolated tasks, inspect diffs in isolation, 1-click squash-merge or discard workers, and delete whole swarms with safe atomic cleanup.
- <img src="assets/icons/feat-concurrent.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Concurrent Workspaces & Calm HUD:** Run chats and autonomous task loops across multiple projects simultaneously, with topbar runtime pills (`[ del ]`, `[ delete swarm ]`, `[ mcp ]`, `[ → N ]`, `[ ● dsp N ]`), live context/speed telemetry, and full git branch/dirty status relocated cleanly to the left-sidebar project hover card.
- <img src="assets/icons/feat-sec.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Diffs & Inspection:** Dedicated right-sidebar **Diffs** drawer (`0 diffs` / `N diffs`) with top-right corner delta pill (`+N -M`), stretch line alignment, and `⤢` center-modal popout for wide inspection. Toggle between `Sidebar` (default, keeping chat turns compact) and `Inline` diffs in Settings.
- <img src="assets/icons/feat-composer.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Composer & Stream UX:** Overlaid composer with `Enter` send and `Shift+Enter` newline across chat and agent workspaces, collapsible `⋯` controls, 60fps `requestAnimationFrame` token streaming with a dedicated `Stream Response` toggle (`On`/`Off`), zero-JS thread virtualization (`content-visibility: auto`), `ArrowUp`/`ArrowDown` prompt recall, 2-click `↺` turn rewind, follow-up queueing, default-on `Compact Steps` (`Glow` / `On` / `Off` — folds multi-step turns with a subtle finish border), collapsible read-only lookup groups, soft `Edge Fade` overlays, and `Auto-Hide Scrollbars`.
- <img src="assets/icons/feat-call.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Peer Consultation (`/call` & `call_bot`):** Query another workspace read-only with `/call <project>` or configure sibling collaborator bots. Multiple peer calls execute concurrently in parallel for multi-model code review and second opinions.
- <img src="assets/icons/feat-sub.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Single-Turn Sub-Agents (`/sub`):** Run `/sub <goal>` to delegate an isolated sub-task without keeping delegation tools enabled for later turns.
- <img src="assets/icons/feat-concurrent.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Persistent Goals (`/goal`):** Run `/goal start <objective> [| verify: <cmd>]`, `/goal status`, `/goal resume`, `/goal stop`, or `/goal clear` to break multi-step work into `.rs/goal.json` milestones with fresh-context resets, discovery notes, and test verification.
- <img src="assets/icons/feat-sec.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Workspace Security:** Switch between Zero Trust (`Ask`), Auto-accept edits (`Edits`), Allow All workspace (`Auto`), and Allow All global (`All`), or grant scoped **Extra Folders…** access (`extra_roots`); `.env` remains blocked unconditionally, Linux `run_command` executes inside a Bubblewrap (`bwrap`) namespace that unmaps `$HOME` and `/tmp` (exposing only the workspace, `extra_roots`, and `/dev/null`-masked `.env`), `read_file` rejects binary or oversized (> 2 MB) files, child shell/MCP spawns scrub inherited credentials (`SSH_AUTH_SOCK`, `*_API_KEY`/`*_TOKEN`/`*_SECRET`/`*_PASSWORD`/`*_CREDENTIAL`/`*_ACCESS_KEY`; explicit `servers.json` `env` preserved), and configured `.env`/env keys are redacted from command output, MCP stderr, and upstream HTTP error bodies.
- <img src="assets/icons/feat-themes.svg" width="15" height="15" align="absmiddle" alt="" /> **Themes & [Per-Theme Typography ↓](#local-fonts):** Featured `Eldritch` plus 12 curated presets (`Aistudio`, `Antigravity`, `Antigravity Light`, `ChatGPT`, `Claude`, `Claude Light`, `Dusk`, `Ember`, `Gemini`, `Perplexity`, `PiRoam`, `T3dark`). Each theme pairs optical tracking/line-height with native OS-installed brand fonts (zero web fonts or CDN latency) and falls back cleanly to `Geist`, `Inter`, or `JetBrains Mono`.
- <img src="assets/icons/feat-themes.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Bot Packs & Mark Styles:** Install custom robot avatars, pixel bots, or AI model logos from any URL (e.g. [j5onrf/railbot-bots](https://github.com/j5onrf/railbot-bots)), with finishes ranging from `Vector` and `Plush` to thin `Bot` outline marks.
- <img src="assets/icons/feat-concurrent.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Multi-Key Providers & Resilience:** Toggle multiple cloud provider slots independently (or `Disable All`), route projects to dedicated slots, abort connect/retry waits in `<30ms`, and stream `↳ <model>` fallback transitions with attempted-model error summaries.
- <img src="assets/icons/feat-bin.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Raw File Previews & Pure-Rust MCP (`plugins/mcp/`):** Open workspace `.html`/`.svg` files directly in a browser tab via `/raw/<file>` (`↗` / `↗ Browser`) or run `● Headless Check` with `browser-mcp` (`~1.2 MiB` raw CDP) alongside SSRF-hardened `web-mcp` (`~3.7 MiB`).
- <img src="assets/icons/feat-local.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Lazy Mobile Voice (`/voice`):** Opt-in capture (`voice_enabled: true`, zero idle overhead) with `0o600` `.voice_token` auth, Tailscale HTTPS origin detection, and Gemini/Whisper transcription over `/api/live`.
- <img src="assets/icons/feat-local.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Local Service:** Listens locally on `http://127.0.0.1:24244` (`RAILBOT_PORT` in `.env`).

---

<p>
  <a href="https://j5onrf.github.io/railbot/">
    <img src="assets/banner-2.png" alt="RailBot — git-worktree agent swarms, themes, and live diffs" width="100%" />
  </a>
</p>

## Quickstart

Install or update to the latest version (uses prebuilt release if published, or clones/pulls `main` and builds with `cargo`):
```bash
curl -fsSL https://raw.githubusercontent.com/j5onrf/railbot/main/setup.sh | bash
```

Or clone and run the installer manually:
```bash
git clone https://github.com/j5onrf/railbot.git ~/.config/railbot
cd ~/.config/railbot
./setup.sh
```

**Providers (`.env` & UI):** Add one or more `*_API_KEY` entries in `~/.config/railbot/.env` (copy a `CUSTOM1`..`CUSTOM9` block for extra OpenAI-compatible endpoints). Enable or disable keys anytime in **Settings → Providers**, and pick which provider each project uses in **Settings → Projects** (or turn all cloud keys off for local `llama.cpp` / `llama-server` on `:8080`).

Launch options:
- <img src="assets/icons/launch-app.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;`./launch.sh` opens the desktop app window
- <img src="assets/icons/launch-web.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;`./launch.sh web` opens in your default browser
- <img src="assets/icons/launch-path.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;`./launch.sh <path>` opens a specific workspace folder directly

<a id="local-fonts"></a>
<details id="local-fonts">
<summary><strong>Optional: Local Fonts for Per-Theme Matching</strong></summary>

RailBot never fetches external web fonts. If a theme's typeface is installed locally (e.g. `~/.local/share/fonts/`), it activates automatically; otherwise it falls back to your RailBot Interface Font (`Geist`, `Inter`, or `JetBrains Mono`).

| Theme | Font Stack | Free Open-Source Download |
| :--- | :--- | :--- |
| **Gemini / Antigravity / Light** | `Google Sans Flex`, `Google Sans` | [Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) (SIL OFL) |
| **Perplexity** | `pplxSans`, `Figtree`, `FK Grotesk` | [Figtree](https://fonts.google.com/specimen/Figtree) (SIL OFL) |
| **Aistudio** | `Inter Variable`, `Inter` | [Inter](https://rsms.me/inter/) (SIL OFL) |
| **T3dark** | `Geist` | [Geist](https://vercel.com/font) (SIL OFL) |
| **ChatGPT** | `Söhne`, `OpenAI Sans`, `DM Sans` | [DM Sans](https://fonts.google.com/specimen/DM+Sans) (SIL OFL twin) |
| **Claude / Light (greeting)** | `Anthropic Serif`, `Source Serif 4`, `Newsreader` | [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) (SIL OFL twin) |

Run `fc-cache -fv` after placing `.ttf`/`.otf` files in `~/.local/share/fonts/`.

</details>

---

<div align="center">
  <a href="LICENSE">MIT License</a>
</div>
