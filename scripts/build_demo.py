#!/usr/bin/env python3
"""
Builds the GitHub Pages live demo from production src/ui.html without modifying src/ui.html.
Outputs:
  - docs/demo-shim.js  (v0.9.0 client-side API + SSE mock shim)
  - docs/app.html      (real src/ui.html + injected demo-shim.js + Google Fonts)
  - docs/index.html    (overview + 720px #demo-frame hosting app.html + fullscreen button)
"""

import hashlib
import json
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC_UI = ROOT / "src" / "ui.html"
ALT_UI = pathlib.Path("/home/j5/.config/rs-agent/plugins/railbot/src/ui.html")
DOCS = ROOT / "docs"
SHELL_JSON = ROOT / "scripts" / "demo_shell.json"
THEMES_DIR = ROOT / "themes"
IDX_OUT = DOCS / "index.html"
APP_OUT = DOCS / "app.html"
SHIM_OUT = DOCS / "demo-shim.js"

SHIM_TEMPLATE = r"""(() => {
  "use strict";

  try {
    const key = "railbot_appearance";
    const cur = JSON.parse(localStorage.getItem(key) || "{}");
    let changed = false;
    if (!cur.zoom || cur.zoom === 100) {
      cur.zoom = 110;
      changed = true;
    }
    if (!cur.greeting) {
      cur.greeting = "3d";
      changed = true;
    }
    if (changed) localStorage.setItem(key, JSON.stringify(cur));
  } catch {}

  const DEMO_THEMES = __THEMES_JSON__;
  const DEMO_BOTPACK = __BOTPACK_JSON__;

  const DEMO_FILES = {
    "SUMMARY.md": "# Kanban Board Summary\n\n- Active MCP server: `kanzo`\n- Next queued card: Verify dispatch health probe\n",
    "dsp_check.py": "def check_dispatch(jobs):\n    queued = [j for j in jobs if j['status'] == 'queued']\n    return {'queued': len(queued), 'ok': True}\n",
    "math_demo.py": "def fib(n: int) -> int:\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n",
    "test_calc.py": "def add(a, b):\n    return a + b\n\ndef is_prime(n):\n    if n < 2: return False\n    return all(n % i != 0 for i in range(2, int(n**0.5) + 1))\n"
  };

  const DEMO_PROFILES = {
    "qwen4kan": "---\ndescription: Qwen4 35B-A3B Kanban Worker (mcp:kanzo)\ntools: Core4\nmcp: [kanzo]\n---\n\nYou are a focused Kanban worker wired to `mcp:kanzo`.\n",
    "qwen4": "---\ndescription: Qwen4 35B-A3B Autonomous Systems Engineer\ntools: 6-tool\n---\n\nConcise systems engineer working on local llama-server.\n",
    "gem35": "---\ndescription: Google Gemini 3.5 Peer Reviewer\ntools: ReadOnly\n---\n\nFast read-only peer reviewer for /call queries.\n",
    "adaptive": "---\ndescription: Adaptive Schema Assistant\ntools: Adaptive\n---\n\nAutomatically scales tool schemas to the task.\n"
  };

  const SUROGATE_HISTORY = [
    {
      role: "user",
      content: "Use call_bot to ask gem35 what function is missing from test_calc.py, then add it to test_calc.py."
    },
    {
      role: "assistant",
      reasoning: "Need to consult gem35 via /call in read-only mode to inspect test_calc.py before editing.",
      content: "",
      elapsed_s: 1.4
    },
    {
      role: "peer_call",
      name: "gem35",
      summary: "auto · gemini · 2 read(s)",
      brief: "Read test_calc.py and name the missing test function.",
      content: "`is_prime`",
      elapsed_s: 2.1,
      ok: true
    },
    {
      role: "tool_card",
      name: "edit_file",
      brief: "test_calc.py",
      summary: "Updated test_calc.py (+4 -0)",
      elapsed_s: 0.1,
      ok: true,
      diff: {
        path: "test_calc.py",
        lines: [
          { kind: "ctx", text: "def add(a, b): return a + b" },
          { kind: "add", text: "def is_prime(n):" },
          { kind: "add", text: "    if n < 2: return False" },
          { kind: "add", text: "    return all(n % i != 0 for i in range(2, int(n**0.5) + 1))" }
        ]
      }
    },
    {
      role: "assistant",
      reasoning: "",
      content: "Added missing `is_prime` coverage to `test_calc.py` after consulting `gem35`.",
      elapsed_s: 0.8
    }
  ];

  const makeProject = (name, profile_name, opts = {}) => ({
    name,
    profile_name,
    is_agent: opts.is_agent !== false,
    external: Boolean(opts.external),
    hud_summary: opts.hud_summary ?? "adp · kan",
    collaborators: opts.collaborators ?? ["gem35", "qwen4"],
    files: opts.files ?? ["README.md"],
    file_count: (opts.files ?? ["README.md"]).length,
    actions: opts.actions ?? [],
    history: opts.history ?? [],
    last_stats: opts.last_stats ?? null
  });

  const STORE = {
    version: "__CARGO_VER__",
    activeName: "kanban",
    provider: {
      kind: "llama-server",
      model: "Swift-Qwen4-35B-A3B",
      endpoint: "http://127.0.0.1:8080/v1",
      max_tokens: 32768
    },
    projects: [
      makeProject("chat-a", "adaptive", { hud_summary: "adp", files: [] }),
      makeProject("gem35", "gem35", { hud_summary: "adp · ro", files: ["test_calc.py"] }),
      makeProject("gem4", "gem35", { hud_summary: "adp", files: [] }),
      makeProject("kanban", "qwen4kan", {
        hud_summary: "adp · kan",
        files: ["SUMMARY.md", "dsp_check.py"],
        actions: [{ cmd: "Run next board task", desc: "MCP: kanzo.next_task" }]
      }),
      makeProject("ling-tiny", "adaptive", { hud_summary: "adp", files: [] }),
      makeProject("nemo", "adaptive", { hud_summary: "adp", files: [] }),
      makeProject("qwen4", "qwen4", {
        hud_summary: "adp · mcp",
        files: ["math_demo.py"],
        actions: [{ cmd: "Run pytest", desc: "Verify math_demo.py" }]
      }),
      makeProject("surogate37", "qwen4", {
        hud_summary: "adp · rb",
        files: ["test_calc.py"],
        history: SUROGATE_HISTORY,
        last_stats: {
          prompt_tokens: 9280,
          cached_tokens: 9180,
          completion_tokens: 142,
          reasoning_tokens: 48,
          tok_per_s: 67.5,
          elapsed_s: 2.8
        }
      }),
      makeProject("tokenlab", "adaptive", { hud_summary: "adp", files: [] })
    ],
    dispatch: {
      enabled: true,
      jobs: [
        {
          id: "dsp-1",
          title: "Verify board sync",
          prompt: "Check mcp:kanzo board cards and summarize blockers into SUMMARY.md",
          status: "queued",
          schedule: "off",
          isolated: true,
          last_summary: ""
        },
        {
          id: "dsp-2",
          title: "Run dsp_check.py",
          prompt: "Run python3 dsp_check.py and confirm zero queued errors.",
          status: "done",
          schedule: "off",
          isolated: true,
          last_summary: "dsp_check.py passed (queued: 1, ok: True)"
        }
      ]
    },
    dispatch_running: [],
    ui_prefs: {
      bot_mode: true,
      show_right_panel: true,
      voice_enabled: false,
      hidden_projects: [],
      project_names: {},
      project_descriptions: {},
      project_collabs: { kanban: ["gem35", "qwen4"], surogate37: ["gem35"] },
      project_bots: {
        "chat-a": "p:chat",
        "gem35": "p:nova",
        "gem4": "p:nova",
        "kanban": "p:fox",
        "ling-tiny": "p:lynx",
        "nemo": "p:visor",
        "qwen4": "p:hex",
        "surogate37": "p:specter",
        "tokenlab": "p:pod"
      }
    }
  };

  function getProj(name) {
    return STORE.projects.find((p) => p.name === name) || STORE.projects[0];
  }

  function buildStatePayload(projName) {
    const ap = getProj(projName || STORE.activeName);
    STORE.activeName = ap.name;
    return {
      ok: true,
      version: STORE.version,
      provider: STORE.provider,
      active_project: ap,
      projects: STORE.projects,
      profiles: Object.keys(DEMO_PROFILES),
      profile_descriptions: {
        qwen4kan: "Qwen4 35B-A3B Kanban Worker (mcp:kanzo)",
        qwen4: "Qwen4 35B-A3B Autonomous Systems Engineer",
        gem35: "Google Gemini Peer Reviewer",
        adaptive: "Adaptive Schema Assistant"
      },
      themes: DEMO_THEMES,
      botpack: DEMO_BOTPACK,
      skills: [],
      dispatch: STORE.dispatch,
      dispatch_running: STORE.dispatch_running,
      ui_prefs: STORE.ui_prefs
    };
  }

  function jsonRes(data, status = 200) {
    return new Response(JSON.stringify(data), {
      status,
      headers: { "Content-Type": "application/json" }
    });
  }

  function sseChatStream(projName, message) {
    const ap = getProj(projName);
    ap.history.push({ role: "user", content: message });
    const encoder = new TextEncoder();
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const ev = (name, obj) => `event: ${name}\ndata: ${JSON.stringify(obj)}\n\n`;

    const isCall = /\/call\b|call_bot/i.test(message);
    const thinkText = isCall
      ? "Routing read-only peer query via /call to gem35 before drafting final response..."
      : "Inspecting active workspace files and preparing concise response...";
    const replyText = isCall
      ? `Consulted \`gem35\` via \`/call\` for \`${ap.name}\` and verified your request: **${message.slice(0, 80)}**.`
      : `**Demo response (\`${ap.name}\`)**\n\nProcessed: \`${message.slice(0, 100)}\`\n\n- UI parity: Real \`src/ui.html\` \`v${STORE.version}\`\n- Transport: Client-side SSE mock in \`demo-shim.js\``;

    const stream = new ReadableStream({
      async start(controller) {
        for (const w of thinkText.split(/(\s+)/)) {
          controller.enqueue(encoder.encode(ev("thinking", { text: w })));
          await wait(16);
        }
        if (isCall) {
          const peer = {
            name: "gem35",
            summary: "auto · gemini · 1 read(s)",
            brief: message.slice(0, 60),
            content: "Looked over `SUMMARY.md` — ready for the next board step.",
            elapsed_s: 0.7,
            ok: true
          };
          ap.history.push({ role: "peer_call", ...peer });
          controller.enqueue(encoder.encode(ev("peer_call", peer)));
          await wait(80);
        }
        for (const w of replyText.split(/(\s+)/)) {
          controller.enqueue(encoder.encode(ev("chunk", { text: w })));
          await wait(18);
        }
        const stats = {
          prompt_tokens: 4120,
          cached_tokens: 3890,
          completion_tokens: 64,
          reasoning_tokens: 22,
          tok_per_s: 74.2,
          elapsed_s: 1.1
        };
        ap.last_stats = stats;
        ap.history.push({ role: "assistant", reasoning: thinkText, content: replyText, elapsed_s: 1.1 });
        controller.enqueue(encoder.encode(ev("stats", stats)));
        controller.enqueue(encoder.encode(ev("done", { ok: true })));
        controller.close();
      }
    });
    return new Response(stream, { status: 200, headers: { "Content-Type": "text/event-stream" } });
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    const rawUrl = typeof input === "string" ? input : (input && input.url) || "";
    let url;
    try { url = new URL(rawUrl, window.location.origin); } catch { return origFetch(input, init); }
    if (url.origin !== window.location.origin || /\.(png|jpe?g|webp|svg|css|js|ico|woff2?)$/i.test(url.pathname)) {
      return origFetch(input, init);
    }

    const path = url.pathname;
    let body = {};
    if (typeof init.body === "string" && init.body.trim()) {
      try { body = JSON.parse(init.body); } catch {}
    }

    if (path === "/api/state") {
      if (!document.getElementById("proj-hover") && document.body) {
        const d = document.createElement("div");
        d.className = "proj-hover";
        d.id = "proj-hover";
        document.body.appendChild(d);
      }
      await new Promise((r) => setTimeout(r, 15));
      return jsonRes(buildStatePayload(url.searchParams.get("project")));
    }
    if (path === "/api/chat") {
      return sseChatStream(body.project || STORE.activeName, body.message || "");
    }
    if (path === "/api/dispatch") {
      if (body.action === "toggle") STORE.dispatch.enabled = !STORE.dispatch.enabled;
      else if (body.action === "create" && body.prompt) {
        STORE.dispatch.jobs.unshift({
          id: "dsp-" + Date.now(),
          title: body.title || "Queued job",
          prompt: body.prompt,
          status: "queued",
          schedule: "off",
          isolated: Boolean(body.isolated),
          last_summary: ""
        });
      } else if (body.action === "run" && body.id) {
        const job = STORE.dispatch.jobs.find((j) => j.id === body.id);
        if (job) {
          job.status = "done";
          job.last_summary = "Simulated dispatch run completed cleanly.";
        }
      } else if (body.action === "delete" && body.id) {
        STORE.dispatch.jobs = STORE.dispatch.jobs.filter((j) => j.id !== body.id);
      } else if (body.action === "clear_done") {
        STORE.dispatch.jobs = STORE.dispatch.jobs.filter((j) => !(j.status === "done" && j.schedule === "off"));
      }
      return jsonRes({ ok: true, dispatch: STORE.dispatch, dispatch_running: [] });
    }
    if (path === "/api/themes") {
      return jsonRes({ themes: DEMO_THEMES });
    }
    if (path === "/api/profile") {
      const name = url.searchParams.get("name") || "qwen4";
      return jsonRes({ path: `${name}.md`, content: DEMO_PROFILES[name] || `# ${name}\n` });
    }
    if (path === "/api/file") {
      const f = url.searchParams.get("path") || "SUMMARY.md";
      return jsonRes({ path: f, content: DEMO_FILES[f] || `// Demo file: ${f}\n` });
    }
    if (path === "/api/bot/call") {
      const target = body.target || "gem35";
      return jsonRes({
        ok: true,
        name: target,
        summary: "auto · read-only",
        content: `Peer response from \`${target}\` for: ${body.prompt || body.message || ""}`,
        elapsed_s: 0.6
      });
    }
    if (path === "/api/settings/ui") {
      Object.assign(STORE.ui_prefs, body);
      return jsonRes({ ok: true, ui_prefs: STORE.ui_prefs });
    }
    if (path === "/api/settings/provider") {
      Object.assign(STORE.provider, body);
      return jsonRes({ ok: true, provider: STORE.provider });
    }
    if (path === "/api/reset") {
      getProj(body.project || STORE.activeName).history = [];
      return jsonRes({ ok: true });
    }
    if (path === "/api/live" || path === "/api/health" || path === "/api/local/status") {
      return jsonRes({ ok: true, demo: true, running: false, version: STORE.version });
    }
    if (path.startsWith("/api/")) {
      return jsonRes({ ok: true, demo: true });
    }
    return origFetch(input, init);
  };

  window.EventSource = class DemoEventSource {
    constructor(url) { this.url = url; this.readyState = 1; setTimeout(() => this.onopen && this.onopen(new Event("open")), 20); }
    addEventListener() {}
    removeEventListener() {}
    close() { this.readyState = 2; }
  };
})();
"""

INDEX_TEMPLATE = r"""__HEAD_TOP__
  .frame {
    position: relative;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: #0d1018;
    color: var(--text);
    box-shadow: 0 28px 80px rgba(0,0,0,.5);
    overflow: hidden;
    height: 720px;
    display: flex;
    flex-direction: column;
  }
  .frame:fullscreen { width: 100vw; height: 100vh; max-width: none; border: 0; border-radius: 0; }
  .frame iframe { width: 100%; height: 100%; border: 0; display: block; background: #14161f; }
  .demo-nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
  .demo-nav-l, .demo-nav-r { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .fs-btn {
    appearance: none; display: inline-flex; align-items: center; gap: 5px;
    padding: 6px 11px; border-radius: 999px; border: 1px solid var(--border);
    background: rgba(255,255,255,0.03); color: var(--muted); font-family: inherit;
    font-size: 12px; font-weight: 500; cursor: pointer; transition: color 0.15s, border-color 0.15s;
  }
  .fs-btn:hover { color: var(--text); border-color: rgba(255,255,255,0.28); }
  .explore-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px; margin-top: 14px; font-size: 12.5px; color: var(--muted); }
  .exp-btn {
    appearance: none; border: 1px solid var(--border); background: rgba(255,255,255,0.03);
    color: var(--muted); padding: 5px 12px; border-radius: 999px; font-family: inherit;
    font-size: 12px; cursor: pointer; transition: color 0.15s, border-color 0.15s;
  }
  .exp-btn:hover { color: var(--text); border-color: rgba(255,255,255,0.28); }
  @media (max-width: 860px) { .frame { height: 540px; } .spec-grid { grid-template-columns: 1fr; } }
</style>
</head>
__OVERVIEW_BLOCK__

  <section class="demo-sec" id="demo-section">
    <div class="demo-nav">
      <div class="demo-nav-l">
        <div class="brand"><img src="assets/logo-eldritch.svg" alt="RailBot" width="22" height="22" /><span>RailBot</span></div>
        <span class="nav-sep"></span>
        <span class="nav-sub">Rust AI Desktop &amp; Web Harness</span>
        <a class="pill-link" href="#overview">&larr; Overview</a>
      </div>
      <div class="demo-nav-r">
        <button type="button" class="fs-btn" id="btn-fs" title="Toggle fullscreen">&#x2922; Fullscreen</button>
        <button type="button" class="cmd-pill copy-cmd">$ git clone https://github.com/j5onrf/railbot.git <span>Copy</span></button>
        <a class="pill-link" href="https://github.com/j5onrf/railbot">GitHub &nearr;</a>
      </div>
    </div>

    <div class="frame" id="demo-frame">
      <iframe id="live-demo-frame" src="app.html" title="RailBot Interactive Demo"></iframe>
    </div>

    <div class="explore-bar">
      <span>Explore:</span>
      <button type="button" class="exp-btn" id="exp-bot">Bot Picker &amp; Auto-Call</button>
      <button type="button" class="exp-btn" id="exp-set">Settings Menu</button>
      <button type="button" class="exp-btn" id="exp-call">Multi-Bot /call</button>
      <button type="button" class="exp-btn" id="exp-mcp">MCP Plugins</button>
      <button type="button" class="exp-btn" id="exp-ui" title="Tip: double-click empty space on topbar, sidebars, or composer">Compact / Auto-Hide (dblclick bars)</button>
    </div>
  </section>
</div>

<script>
(() => {
  const frame = document.getElementById("demo-frame");
  const iframe = document.getElementById("live-demo-frame");
  const fsBtn = document.getElementById("btn-fs");

  fsBtn.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement === frame) await document.exitFullscreen();
      else if (frame.requestFullscreen) await frame.requestFullscreen();
      else window.open("app.html", "_blank");
    } catch { window.open("app.html", "_blank"); }
  });
  document.addEventListener("fullscreenchange", () => {
    fsBtn.textContent = document.fullscreenElement === frame ? "✕ Exit Fullscreen" : "⤢ Fullscreen";
  });
  document.querySelectorAll(".copy-cmd").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("git clone https://github.com/j5onrf/railbot.git");
        const span = btn.querySelector("span");
        if (span) { span.textContent = "Copied!"; setTimeout(() => (span.textContent = "Copy"), 1500); }
      } catch {}
    });
  });
  function withApp(fn) {
    const run = () => { const w = iframe.contentWindow; if (w) fn(w); };
    if (iframe.contentWindow && iframe.contentDocument?.readyState === "complete") run();
    else iframe.addEventListener("load", run, { once: true });
  }
  document.getElementById("exp-bot").onclick = () => withApp((w) => w.document.getElementById("btn-brand-settings")?.click());
  document.getElementById("exp-set").onclick = () => withApp((w) => w.openSettings ? w.openSettings("providers") : w.document.getElementById("btn-settings")?.click());
  document.getElementById("exp-call").onclick = () => withApp((w) => w.openCallModal ? w.openCallModal("gem35") : w.loadState?.("surogate37"));
  document.getElementById("exp-mcp").onclick = () => withApp((w) => w.openSettings?.("mcp"));
  let uiStep = 0;
  document.getElementById("exp-ui").onclick = () => withApp((w) => {
    uiStep = (uiStep + 1) % 3;
    const d = w.document, hide = uiStep !== 0, rail = uiStep === 1 ? "always" : (uiStep === 2 ? "autohide" : "off");
    w.applyAppearance?.({ leftRail: rail, rightRail: rail, hideTopbar: uiStep === 2, compactComposer: hide ? "on" : "off" });
    if (d.getElementById("sidebar-left")?.classList.contains("hidden") !== hide) d.getElementById("btn-toggle-proj")?.click();
    if (d.getElementById("sidebar-right")?.classList.contains("hidden") !== hide) d.getElementById("btn-toggle-task")?.click();
  });
})();
</script>
</body>
</html>
"""


def check_parity() -> None:
    if ALT_UI.exists():
        same = subprocess.run(["cmp", "-s", str(SRC_UI), str(ALT_UI)]).returncode == 0
        print(f"src/ui.html parity: {'PARITY OK' if same else 'WARNING: MISMATCH with rs-agent copy'}")


def load_themes():
    themes = []
    for p in sorted(THEMES_DIR.glob("*.json")):
        try:
            data = json.loads(p.read_text(encoding="utf-8"))
        except Exception:
            continue
        if isinstance(data, dict) and "bg" in data and "text" in data:
            data.setdefault("id", f"custom:{p.stem}")
            data.setdefault("source", "custom")
            themes.append(data)
    return themes


def build_shim(themes, botpack_obj) -> str:
    return (
        SHIM_TEMPLATE
        .replace("__THEMES_JSON__", json.dumps(themes, indent=2))
        .replace("__BOTPACK_JSON__", json.dumps(botpack_obj))
    )


def build_app_html(src_ui_html: str, fonts_html: str, shim_hash: str) -> str:
    inject = f'<script src="demo-shim.js?v={shim_hash}"></script>\n' + fonts_html
    if re.search(r"<head[^>]*>", src_ui_html, flags=re.IGNORECASE):
        return re.sub(
            r"(<head[^>]*>)",
            lambda m: m.group(1) + "\n  " + inject.strip(),
            src_ui_html,
            count=1,
            flags=re.IGNORECASE,
        )
    return inject + "\n" + src_ui_html


def build_index_html(head_top: str, overview_block: str) -> str:
    return (
        INDEX_TEMPLATE
        .replace("__HEAD_TOP__", head_top)
        .replace("__OVERVIEW_BLOCK__", overview_block)
    )


def main() -> None:
    check_parity()
    ver_m = re.search(r'^version\s*=\s*"([^"]+)"', (ROOT / "Cargo.toml").read_text(encoding="utf-8"), re.M)
    assert ver_m is not None, "version not found in Cargo.toml"
    cargo_ver = ver_m.group(1)

    shell = json.loads(SHELL_JSON.read_text(encoding="utf-8"))
    src_ui_html = SRC_UI.read_text(encoding="utf-8")
    themes = load_themes()

    shim_txt = build_shim(themes, shell["botpack"]).replace("__CARGO_VER__", cargo_ver)
    shim_hash = hashlib.sha256(shim_txt.encode("utf-8")).hexdigest()[:10]
    overview_html = re.sub(
        r'(<a class="ver-badge"[^>]*>)v[0-9.]+(</a>)',
        rf"\g<1>v{cargo_ver}\g<2>",
        shell["overview_block"],
        count=1,
    )
    SHIM_OUT.write_text(shim_txt, encoding="utf-8")
    APP_OUT.write_text(build_app_html(src_ui_html, shell["fonts_html"], shim_hash), encoding="utf-8")
    IDX_OUT.write_text(build_index_html(shell["head_top"], overview_html), encoding="utf-8")

    print(f"Loaded {len(themes)} themes from {THEMES_DIR}")
    print(f"Wrote {SHIM_OUT} ({SHIM_OUT.stat().st_size:,} bytes)")
    print(f"Wrote {APP_OUT} ({APP_OUT.stat().st_size:,} bytes)")
    print(f"Wrote {IDX_OUT} ({IDX_OUT.stat().st_size:,} bytes)")
    check_parity()


if __name__ == "__main__":
    main()
