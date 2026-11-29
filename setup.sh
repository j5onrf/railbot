#!/usr/bin/env bash
set -euo pipefail

DATA_DIR="${RAILBOT_HOME:-$HOME/.config/railbot}"
REPO_URL="https://github.com/j5onrf/railbot"
TMP_DIR=""
cleanup() { [ -n "$TMP_DIR" ] && rm -rf "$TMP_DIR"; }
trap cleanup EXIT

SCRIPT_DIR=""
if [ -n "${BASH_SOURCE[0]:-}" ] && [ -f "${BASH_SOURCE[0]}" ]; then
    SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
fi

sync_runtime_tree() {
    local src="$1"
    mkdir -p "$DATA_DIR/projects"
    for f in railbot launch.sh setup.sh railbot.desktop .env.example system_instructions.md README.md LICENSE; do
        [ -f "$src/$f" ] && cp -f "$src/$f" "$DATA_DIR/$f"
    done
    for d in assets profiles skills themes plugins; do
        if [ -d "$src/$d" ]; then
            mkdir -p "$DATA_DIR/$d"
            cp -af "$src/$d/." "$DATA_DIR/$d/"
        fi
    done
    if [ -d "$src/projects" ]; then
        for pd in "$src/projects"/*/; do
            [ -d "$pd" ] || continue
            local name
            name="$(basename "$pd")"
            mkdir -p "$DATA_DIR/projects/$name"
            [ -f "$pd/.gitkeep" ] && cp -n "$pd/.gitkeep" "$DATA_DIR/projects/$name/.gitkeep" || true
        done
    fi
}

if [ -n "$SCRIPT_DIR" ] && [ -f "$SCRIPT_DIR/launch.sh" ]; then
    if [ "$SCRIPT_DIR" != "$DATA_DIR" ]; then
        sync_runtime_tree "$SCRIPT_DIR"
    fi
else
    OS="$(uname -s)"
    ARCH="$(uname -m)"
    if [ "$OS" = "Linux" ] && [ "$ARCH" = "x86_64" ]; then
        TMP_DIR="$(mktemp -d)"
        echo "Downloading RailBot (Linux x86_64)..."
        if curl -fsSL "$REPO_URL/releases/latest/download/railbot-linux-x86_64.tar.gz" -o "$TMP_DIR/railbot.tar.gz"; then
            tar -xzf "$TMP_DIR/railbot.tar.gz" -C "$TMP_DIR"
            sync_runtime_tree "$TMP_DIR"
        fi
    fi
    if [ ! -f "$DATA_DIR/launch.sh" ]; then
        if [ -d "$DATA_DIR/.git" ]; then
            git -C "$DATA_DIR" pull --ff-only
        else
            git clone "$REPO_URL.git" "$DATA_DIR"
        fi
    fi
fi

chmod +x "$DATA_DIR/launch.sh" "$DATA_DIR/setup.sh" 2>/dev/null || true

BIN=""
if [ -x "$DATA_DIR/target/release/railbot" ]; then
    BIN="$DATA_DIR/target/release/railbot"
elif [ -x "$DATA_DIR/railbot" ]; then
    BIN="$DATA_DIR/railbot"
elif [ -f "$DATA_DIR/Cargo.toml" ]; then
    command -v cargo >/dev/null 2>&1 || { echo "Install Rust (https://rustup.rs) to build from source."; exit 1; }
    cargo build --release --manifest-path "$DATA_DIR/Cargo.toml"
    BIN="$DATA_DIR/target/release/railbot"
else
    echo "Error: no railbot binary or Cargo.toml found in $DATA_DIR" >&2
    exit 1
fi
chmod +x "$BIN"

mkdir -p "$HOME/.local/bin"
ln -sf "$BIN" "$HOME/.local/bin/railbot"

if [ ! -f "$DATA_DIR/.env" ] && [ -f "$DATA_DIR/.env.example" ]; then
    cp "$DATA_DIR/.env.example" "$DATA_DIR/.env"
    chmod 600 "$DATA_DIR/.env"
fi

if [ "$(uname -s)" != "Darwin" ]; then
    DESKTOP_DIR="$HOME/.local/share/applications"
    ICON_DIR="$HOME/.local/share/icons/hicolor/scalable/apps"
    mkdir -p "$DESKTOP_DIR" "$ICON_DIR"
    [ -f "$DATA_DIR/assets/railbot.svg" ] && ln -sf "$DATA_DIR/assets/railbot.svg" "$ICON_DIR/railbot.svg"
    cat <<DESKTOP > "$DESKTOP_DIR/railbot.desktop"
[Desktop Entry]
Version=1.0
Type=Application
Name=RailBot
GenericName=AI Agent Surface
Comment=Local-first desktop and web AI agent harness
Exec=$DATA_DIR/launch.sh
Icon=railbot
Terminal=false
StartupNotify=true
Categories=Development;IDE;Utility;
Keywords=ai;agent;llm;rust;railbot;
DESKTOP
    update-desktop-database "$DESKTOP_DIR" >/dev/null 2>&1 || true
fi

echo "✓ RailBot installed to $DATA_DIR"
echo "  1. Configure an API key or LOCAL_PORT in: $DATA_DIR/.env"
echo "  2. Launch desktop app: $DATA_DIR/launch.sh  (or CLI: railbot)"
