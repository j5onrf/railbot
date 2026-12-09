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

BUILT_BIN=""
if [ -d "$DATA_DIR/.git" ] && command -v git >/dev/null 2>&1; then
    echo "Updating RailBot from git..."
    git -C "$DATA_DIR" pull --ff-only
elif [ -n "$SCRIPT_DIR" ] && [ -f "$SCRIPT_DIR/launch.sh" ]; then
    if [ "$SCRIPT_DIR" != "$DATA_DIR" ]; then
        sync_runtime_tree "$SCRIPT_DIR"
    fi
else
    OS="$(uname -s)"
    ARCH="$(uname -m)"
    GOT_PREBUILT=0
    ASSET_NAME=""
    case "$OS:$ARCH" in
        Linux:x86_64) ASSET_NAME="railbot-linux-x86_64.tar.gz" ;;
        Linux:aarch64|Linux:arm64) ASSET_NAME="railbot-linux-arm64.tar.gz" ;;
        Darwin:arm64|Darwin:aarch64) ASSET_NAME="railbot-darwin-arm64.tar.gz" ;;
        Darwin:x86_64) ASSET_NAME="railbot-darwin-x86_64.tar.gz" ;;
    esac
    if [ -n "$ASSET_NAME" ]; then
        TMP_DIR="$(mktemp -d)"
        if curl -fsSL "$REPO_URL/releases/latest/download/$ASSET_NAME" -o "$TMP_DIR/railbot.tar.gz" 2>/dev/null; then
            echo "Installing prebuilt RailBot ($ASSET_NAME)..."
            tar -xzf "$TMP_DIR/railbot.tar.gz" -C "$TMP_DIR"
            sync_runtime_tree "$TMP_DIR"
            GOT_PREBUILT=1
        fi
    fi
    if [ "$GOT_PREBUILT" -eq 0 ]; then
        echo "Cloning RailBot from main..."
        git clone "$REPO_URL.git" "$DATA_DIR"
    fi
fi

chmod +x "$DATA_DIR/launch.sh" "$DATA_DIR/setup.sh" 2>/dev/null || true

if [ -f "$DATA_DIR/Cargo.toml" ] && command -v cargo >/dev/null 2>&1; then
    cargo build --release --manifest-path "$DATA_DIR/Cargo.toml"
    BUILT_BIN="$DATA_DIR/target/release/railbot"
elif [ -x "$DATA_DIR/railbot" ]; then
    BUILT_BIN="$DATA_DIR/railbot"
elif [ -x "$DATA_DIR/target/release/railbot" ]; then
    BUILT_BIN="$DATA_DIR/target/release/railbot"
else
    echo "Install Rust (https://rustup.rs) to build RailBot from source." >&2
    exit 1
fi
chmod +x "$BUILT_BIN"

mkdir -p "$HOME/.local/bin"
ln -sf "$BUILT_BIN" "$HOME/.local/bin/railbot"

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

echo "✓ RailBot is ready at $DATA_DIR"
echo "  1. Configure an API key or LOCAL_PORT in: $DATA_DIR/.env"
echo "  2. Launch desktop app: $DATA_DIR/launch.sh  (or CLI: railbot)"
