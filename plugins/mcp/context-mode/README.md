# context-mode MCP Plugin

Optional local SQLite FTS5 indexing/search MCP server (`mksglu/context-mode`) for keeping large docs and logs out of model context windows.

## Requirements
- **Node.js >= 24.15.0** (`node -v`)

## Setup
1. Install locally inside this folder (no `sudo`, no `npx` cold-start lag):
   ```bash
   cd ~/.config/railbot/plugins/mcp/context-mode
   npm init -y && npm install context-mode
   ```
2. Register in `~/.config/railbot/plugins/mcp/servers.json`:
   ```json
   "context-mode": {
     "command": "${HOME}/.config/railbot/plugins/mcp/context-mode/node_modules/.bin/context-mode",
     "args": [],
     "env": {}
   }
   ```

## Usage
- **UI Toggle:** **Settings → MCP / Plugins** lets you inspect tools or toggle `mcp: context-mode` in the active profile's frontmatter.
- **Profile Frontmatter (recommended):**
  ```yaml
  mcp: context-mode
  mcp_tools: ctx_index, ctx_search, ctx_stats
  ```
  * Setting `mcp_tools` keeps schema prefill small (enables `compact_mcp_schema`) and omits `ctx_execute` / `ctx_batch`, which run outside RailBot's `SecurityBoundary`/`bwrap` sandbox.
  * Runtime tool names exposed to the model: `mcp_context-mode_ctx_index`, `mcp_context-mode_ctx_search`, `mcp_context-mode_ctx_stats`.
- **Hybrid Swarm Tip:** On CPU-only local models, keep 1 local `qwen4` slot as Master and run `gem35-swarm` (cloud) workers in parallel; multi-GPU/VRAM users can run `qwen4-swarm` across multiple slots.

## Remove
1. Toggle off or remove `mcp: context-mode` from profile frontmatter.
2. Delete `"context-mode"` from `~/.config/railbot/plugins/mcp/servers.json`.
3. `rm -rf ~/.config/railbot/plugins/mcp/context-mode`
