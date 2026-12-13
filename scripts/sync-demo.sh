#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC="$ROOT/src/ui.html"
DEST="$ROOT/docs/demo.html"
ROUTES_OUT="$ROOT/docs/detected-routes.txt"

python3 - "$SRC" "$DEST" "$ROUTES_OUT" << 'INNER_PY'
import pathlib, re, sys
src_path, dest_path, routes_path = map(pathlib.Path, sys.argv[1:4])
html = src_path.read_text(encoding="utf-8", errors="replace")
shim_tag = '<script src="demo-shim.js"></script>'
if "demo-shim.js" not in html:
    if re.search(r"<head[^>]*>", html, flags=re.IGNORECASE):
        html = re.sub(r"(<head[^>]*>)", r"\1\n  " + shim_tag, html, count=1, flags=re.IGNORECASE)
    else:
        html = shim_tag + "\n" + html
dest_path.write_text(html, encoding="utf-8")

fetches = sorted(set(re.findall(r"""(?:fetch|EventSource|WebSocket)\(\s*[`'\"]([^`'\"]+)[`'\"]""", html)))
tpl_fetches = sorted(set(re.findall(r"""fetch\(\s*`([^`]+)`""", html)))
api_strings = sorted(set(re.findall(r"""['\"`](/api/[^'\"`\s]+)['\"`]""", html)))
routes_path.write_text("\n".join([
    "=== FETCH / STREAM ===", *fetches,
    "", "=== TEMPLATE FETCH ===", *tpl_fetches,
    "", "=== /api/ STRINGS ===", *api_strings
]) + "\n", encoding="utf-8")
print(f"Synced {src_path} -> {dest_path} ({len(html):,} bytes)")
INNER_PY
