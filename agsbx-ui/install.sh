#!/usr/bin/env bash
# agsbx-ui 一键安装脚本
# 用法：
#   bash install.sh
# 作用：下载 agsbx-ui.sh 到 /usr/local/bin/agsbx-ui（非 root 装到 ~/bin）
set -euo pipefail

RAW_UI="https://raw.githubusercontent.com/GuuVa999/dns-panel/main/agsbx-ui/agsbx-ui.sh"
TMP="$(mktemp "${TMPDIR:-/tmp}/agsbx-ui.XXXXXX")"
trap 'rm -f "$TMP"' EXIT

if command -v curl >/dev/null 2>&1; then
  curl -fsSL --connect-timeout 15 --max-time 120 "$RAW_UI" -o "$TMP"
elif command -v wget >/dev/null 2>&1; then
  wget -q --timeout=20 -O "$TMP" "$RAW_UI"
else
  echo "[x] 需要 curl 或 wget" >&2; exit 1
fi

if ! head -n1 "$TMP" | grep -q '^#!'; then
  echo "[x] 下载内容不是脚本，请检查网络：$RAW_UI" >&2; exit 1
fi

if [ "$(id -u)" -eq 0 ]; then
  BIN_DIR="/usr/local/bin"
else
  BIN_DIR="$HOME/bin"
  mkdir -p "$BIN_DIR"
  grep -qF 'export PATH="$HOME/bin:$PATH"' "$HOME/.bashrc" 2>/dev/null || \
    echo 'export PATH="$HOME/bin:$PATH"' >> "$HOME/.bashrc"
fi

install -m 755 "$TMP" "$BIN_DIR/agsbx-ui"
echo "[OK] 已安装：$BIN_DIR/agsbx-ui"
echo "     运行：agsbx-ui"
