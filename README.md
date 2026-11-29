<h1>
  <img alt="RailBot Logo" src="assets/railbot.svg" width="38" height="38" align="absmiddle" />
  RailBot
</h1>

<p>
  <a href="https://github.com/j5onrf/railbot/releases"><img src="https://shieldcn.dev/badge/version-v0.5.8.svg?variant=secondary" alt="Version"></a>
  <a href="https://github.com/j5onrf/railbot"><img src="https://shieldcn.dev/badge/Rust.svg?variant=branded&brand=rust" alt="Rust"></a>
  <a href="https://github.com/j5onrf/railbot/blob/main/LICENSE"><img src="https://shieldcn.dev/badge/license-MIT.svg?variant=secondary" alt="License"></a>
  <a href="https://j5onrf.github.io/railbot/"><img src="https://shieldcn.dev/badge/demo-live-22c55e.svg?variant=secondary" alt="Live Demo"></a>
</p>

<p>
  <strong>Rust desktop and web interface built on <a href="https://github.com/j5onrf/rs-agent">rs-agent</a> for local GGUF and cloud models.</strong>
</p>

<p>
  <a href="https://j5onrf.github.io/railbot/">
    <img src="assets/banner.png" alt="RailBot" width="100%" />
  </a>
</p>

<div align="center">

### [Launch Interactive Web Demo &rarr;](https://j5onrf.github.io/railbot/)

</div>

---

## Hybrid Cloud Rescue

When an agent stalls after two rounds of repeated errors or duplicate calls:

- **1-Click Rescue:** An inline button appears on stall to consult a cloud reviewer for that turn only.
- **Auto-Escalate:** Set to **Auto** in profile settings to trigger the diagnostic step automatically.
- **Read-Only Diagnosis:** The cloud reviewer audits the workspace read-only and passes the fix back to the local model to continue.

<p align="center">
  <img src="assets/rescue-flow.svg" alt="RailBot Hybrid Cloud Rescue Workflow" width="100%" />
</p>

---

## Features

<img src="assets/rescue-symbol.svg" alt="RailBot Features" align="right" width="42%" />

- **Self-Contained Binary:** The web and desktop interface (`ui.html`) is compiled directly into the executable.

- **Concurrent Workspaces:** Run chats and autonomous task loops across multiple projects simultaneously, with background indicators in the topbar and sidebar.

- **Peer Consultation (`/call`):** Query another workspace read-only with `/call <project>` for a second opinion or code review.

- **Single-Turn Sub-Agents (`/sub`):** Run `/sub <goal>` to delegate an isolated sub-task without keeping delegation tools enabled for later turns.

- **Workspace Security:** Toggle between Zero Trust (prompts before file edits and shell commands) and Allow All. Reading or writing `.env` is blocked unconditionally.

- **Themes and Desktop Sync:** Sync with Omarchy and Noctalia desktop palettes, import VS Code theme JSON files, or use custom JSON color schemes.

- **Local Service:** Listens locally on `http://127.0.0.1:24244` (`RAILBOT_PORT` in `.env`).
<br clear="right" />

---

<p>
  <a href="https://j5onrf.github.io/railbot/">
    <img src="assets/railbot-5.jpeg" alt="RailBot" width="100%" />
  </a>
</p>

## Quickstart

Install prebuilt binary (Linux x86_64) or build from source:
```bash
curl -fsSL https://raw.githubusercontent.com/j5onrf/railbot/main/setup.sh | bash
```

Or clone and run the installer manually:
```bash
git clone https://github.com/j5onrf/railbot.git ~/.config/railbot
cd ~/.config/railbot
./setup.sh
```

Launch options:
- `./launch.sh` opens the desktop app window
- `./launch.sh web` opens in your default browser
- `./launch.sh <path>` opens a specific workspace folder directly

---

<div align="center">
  <a href="LICENSE">MIT License</a>
</div>
