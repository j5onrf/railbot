<h1>
  <img alt="RailBot Logo" src="assets/railbot.svg" width="38" height="38" align="absmiddle" />
  RailBot
</h1>

<p>
  <a href="https://github.com/j5onrf/railbot/releases"><img src="https://shieldcn.dev/badge/version-v0.9.62.svg?variant=secondary" alt="Version"></a>
  <a href="https://github.com/j5onrf/railbot"><img src="https://shieldcn.dev/badge/Rust.svg?variant=branded&brand=rust" alt="Rust"></a>
  <a href="https://github.com/j5onrf/railbot/blob/main/LICENSE"><img src="https://shieldcn.dev/badge/license-MIT.svg?variant=secondary" alt="License"></a>
  <a href="https://j5onrf.github.io/railbot/"><img src="https://shieldcn.dev/badge/demo-live-22c55e.svg?variant=secondary" alt="Live Demo"></a>
</p>

<p>
  A Rust AI coding agent and local workspace built on <a href="https://github.com/j5onrf/rs-agent">rs-agent</a>, featuring Bubblewrap sandboxing, git worktree swarms, and MCP support for local and cloud models.
</p>

<p>
  <a href="https://j5onrf.github.io/railbot/">
    <img alt="RailBot Desktop Interface" src="https://github.com/user-attachments/assets/fa448c1f-dd82-4b37-ada1-540623fec2e7" width="100%" />
  </a>
</p>

<details>
<summary><strong>More Themes &amp; Screenshots</strong></summary>

**Piroam.json**
<img alt="RailBot Claude Theme" src="https://github.com/user-attachments/assets/2b795871-2865-4abd-a916-1da490e4aea6" width="100%" />

**Claude.json**
<img alt="RailBot Claude Theme" src="https://github.com/user-attachments/assets/11648ef4-0e01-413e-970f-c664569d107b" width="100%" />

</details>

---

## Profiles

**Profiles are per-model Markdown configs** (`profiles/*.md`) that tune the system prompt, tool schema, reasoning budget, and local-model adapters to a specific model and workflow. Small local models in particular gain a lot from tight, model-specific directives — keeping `<think>` concise, batching independent tool calls, cutting context overhead, and improving eval scores without changing the model weights.

```yaml
---
description: "Uni-Merge Qwen4 35B-A3B (10-in-1)"
reasoning_budget: 500   # token cap (0–10000) or tier (low..xhigh)
adapters: true          # heal JSON, OpenCode/Pi aliases, paths & line gutters
---
ROLE: Uni-Merge-Qwen4-35B-A3B Systems & Coding Engineer.

- Emit tool calls directly; batch independent calls in one turn.
- Known text -> `edit_file` Turn 1; unknown -> `read_file` once.
```

| Key | Purpose |
| :--- | :--- |
| `description` | Short tagline shown under the profile |
| `reasoning_budget` | Token cap (`0–10000`) or tier (`low`..`xhigh`) |
| `ctx` | Context ceiling override (e.g. `8192`, `65536`, `1m`) |
| `adapters` | `true` — self-heal malformed JSON, paths, aliases & gutters for local models |
| `core4` / `purebash` | `true` — minimal 4-tool or single `run_command` schema |
| `delegate` | `true` — attach the `delegate_task` sub-agent tool |
| `mcp` / `mcp_tools` | Attach MCP server(s) and an optional tool allowlist |
| `provider` | Default provider slot for this profile (can still be overridden per project) |

Create or edit profiles directly in **Settings → Profiles**, assign one per project, and test tweaks against `eva`.

---

## Quickstart

Install or update to the latest version (uses prebuilt release if published, or clones/pulls `main` and builds with `cargo`):
```bash
curl -fsSL https://raw.githubusercontent.com/j5onrf/railbot/main/setup.sh | bash
```

Or clone and run manually:
```bash
git clone https://github.com/j5onrf/railbot.git ~/.config/railbot
cd ~/.config/railbot
./setup.sh
```

**Providers (`.env` & UI):** Add one or more `*_API_KEY` entries in `~/.config/railbot/.env` (`CUSTOM1`..`CUSTOM9` supported for extra OpenAI-compatible endpoints), toggle keys in **Settings → Providers**, or disable all cloud keys for local `llama.cpp` / `llama-server` on `:8080`.

Launch options:
- <img src="assets/icons/launch-app.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;`./launch.sh` opens the standalone app window
- <img src="assets/icons/launch-web.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;`./launch.sh web` opens in your default browser
- <img src="assets/icons/launch-path.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;`./launch.sh <path>` opens a specific workspace folder directly

---

## Footprint & Benchmarks

Built in Rust with a single embedded `ui.html` (zero bundler, zero external font/CDN requests) and `TCP_NODELAY` SSE streaming:

| Metric | Measured Result |
| :--- | :--- |
| **Idle Memory (`VmRSS` / `RssAnon`)** | **`7.98 MiB`** total RSS (`0.92 MiB` private heap, `6` threads) |
| **UI Serve (`GET /`, `391 KB`)** | **`0.25–1.49 ms`** (`0.62 ms` avg over loopback, `0` external network requests) |
| **Workspace State (`GET /api/state`)** | **`0.85–1.05 ms`** (`0.94 ms` avg across `12` projects × `100` files, `30`-run avg) |
| **Release Binary Size** | **`~7.8 MiB`** self-contained executable |

*Measured locally on Linux x86_64 against `target/release/railbot` in an isolated workspace.*

---

## Swarm Deployment

Spin up isolated parallel agent teams in dedicated git worktrees:

- <img src="assets/icons/swarm-cmd.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Quick Launch (`/swarm`):** Run `/swarm`, `/swarm 4`, or `/swarm gem35 4` to launch 2–20 agents with matching profiles.
- <img src="assets/icons/swarm-worktrees.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Isolated Worktrees:** One master repo plus parallel worker branches (`+ Fork` anytime), each with independent diffs and profiles.
- <img src="assets/icons/swarm-merge.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Review &amp; Merge:** Inspect each worker's changes in isolation, then 1-click squash-merge, discard, or delete the swarm atomically.

---

## Peer Assist (Rescue, Guide & Judge)

Let a fast local model handle ~90% of the work and call a stronger cloud peer only for the hard 10%—upfront planning, stall recovery, or final verification. Configure it per project in **Settings → Profiles → Peer Assist**:

- <img src="assets/icons/rescue-click.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Button &amp; Auto on Stall:** Show a 1-click **Rescue** button or auto-escalate after two stalled rounds of repeated errors or duplicate calls.
- <img src="assets/icons/rescue-auto.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Guide &amp; Judge:** **Guide** (`>target`) plans edge cases before Step 1; **Judge** (`=target`) reviews the final answer/changes (`LGTM` or 1 concise fix pass).
- <img src="assets/icons/rescue-read.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Read-Only Peer Audit:** The peer inspects the workspace read-only and hands guidance or fixes back to the local model, surfacing inactive-provider hints directly in the step dock.

**How to use (Local Driver + Cloud Peer):**
1. Pin your local project (e.g. `Uni-qwen4`) to **`LOCAL`** in **Projects**, and **Activate** the cloud peer key (e.g. `Helium`) in **Providers**.
2. In **Settings → Profiles → Peer Assist**, choose your cloud sibling and mode: **`Auto`** (free unless stalled), **`Judge`** (local executes, cloud verifies before finish), or **`Guide`** (cloud plans upfront for tricky bugs).

---

## Features

- <img src="assets/icons/feat-bin.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Self-Contained Binary:** The entire interface (`ui.html`) is compiled into the executable (<1ms startup, zero external dependencies).
- <img src="assets/icons/feat-composer.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Docked Steps &amp; Composer UX:** Latest turn steps dock neatly behind the composer with a 3-lap completion glow (`Compact steps · Glow`) and upward details popover (`Dock: On/Off`), plus 60fps `rAF` streaming, prompt recall (`↑`/`↓`), 2-click `↺` turn rewind, follow-up queueing, and collapsible `⋯` controls.
- <img src="assets/icons/feat-bin.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Sandboxed App Previews &amp; Pure-Rust MCP (`plugins/mcp/`):** Open inline <code>html</code> / <code>svg</code> code blocks (`↗`) via `/preview/<id>` or workspace files via `/raw/<file>` inside isolated Chromium `--app=` windows (`Content-Security-Policy: sandbox allow-scripts`), alongside `browser-mcp` (`~1.2 MiB` raw CDP) and SSRF-hardened `web-mcp` (`~3.7 MiB`).
- <img src="assets/icons/feat-concurrent.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Autonomous Dispatch (`dsp`) &amp; Goals (`/goal`):** Built-in per-workspace task queue/scheduler (`1h`, `6h`, `daily`, `▶ Dispatch All`) and persistent `.rs/goal.json` milestone loops with test verification.
- <img src="assets/icons/feat-sec.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Diffs &amp; Inspection:** Right-sidebar **Diffs** drawer (`+N -M` delta pill, `⤢` modal popout) or inline diff mode.
- <img src="assets/icons/feat-call.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Peer Consultation (`/call`) &amp; Sub-Agents (`/sub`):** Query sibling workspaces read-only in parallel or delegate single-turn isolated sub-tasks.
- <img src="assets/icons/feat-sec.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Bubblewrap Security:** Four trust tiers (`Ask`, `Edits`, `Auto`, `All`) plus scoped `extra_roots`. `.env` stays blocked, Linux `run_command` executes inside `bwrap` (unmapping `$HOME` and `/tmp`, masking `.env` with `/dev/null`), child spawns scrub inherited credentials, and keys are redacted from output and logs.
- <img src="assets/icons/feat-themes.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**15 Themes, Bot Packs &amp; [Local Fonts ↓](#local-fonts):** Includes `Eldritch`, `PiRoam`, `Claude`, `Antigravity`, `Aistudio`, `ChatGPT`, `Gemini`, `Perplexity`, `T3dark`, and more—plus custom pixel/bot packs ([j5onrf/railbot-bots](https://github.com/j5onrf/railbot-bots)), `Vector`/`Plush`/`Bot` styles, and quick `Icons`/`Dock` toggles in the Bot Picker.
- <img src="assets/icons/feat-concurrent.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Multi-Key Providers &amp; Resilience:** Toggle cloud keys independently, route projects per slot, abort waits in `<30ms`, and stream `↳ <model>` fallback transitions.
- <img src="assets/icons/feat-local.svg" width="15" height="15" align="absmiddle" alt="" />&nbsp;**Lazy Mobile Voice (`/voice`) &amp; Local Service:** Opt-in voice capture (`0o600` `.voice_token`, Tailscale HTTPS detection, Gemini/Whisper over `/api/live`) and loopback server on `http://127.0.0.1:24244` (`RAILBOT_PORT`).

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
| **DeepSeek** | `Liberation Sans`, `-apple-system`, `Segoe UI` | [Liberation Sans](https://github.com/liberationfonts/liberation-fonts) (SIL OFL / Preinstalled on Linux) |

Run `fc-cache -fv` after placing `.ttf`/`.otf` files in `~/.local/share/fonts/`.

</details>

---

<div align="center">
  <a href="LICENSE">MIT License</a>
</div>
