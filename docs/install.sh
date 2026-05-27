#!/usr/bin/env bash

set -euo pipefail

REPO_RAW_BASE="https://raw.githubusercontent.com/almas-x/hermes-wrapper/main"
SCRIPT_NAME="hermes"
INSTALL_DIR="${INSTALL_DIR:-/usr/local/bin}"
DEST_PATH="${INSTALL_DIR}/${SCRIPT_NAME}"
TMP_PATH="$(mktemp)"

cleanup() {
  rm -f "$TMP_PATH"
}
trap cleanup EXIT

require_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "[!] Error: missing required command: $1" >&2
    exit 1
  fi
}

require_cmd curl
require_cmd chmod
require_cmd install

if ! mkdir -p "$INSTALL_DIR" 2>/dev/null; then
  echo "[!] Error: cannot write to ${INSTALL_DIR}." >&2
  echo "[i] Try: sudo bash install.sh  or set INSTALL_DIR to a writable path." >&2
  exit 1
fi

echo "[*] Downloading ${SCRIPT_NAME} from ${REPO_RAW_BASE}/${SCRIPT_NAME} ..."
curl -fsSL "${REPO_RAW_BASE}/${SCRIPT_NAME}" -o "$TMP_PATH"

install -m 0755 "$TMP_PATH" "$DEST_PATH"

echo "[+] Installed to: $DEST_PATH"
echo "[i] Run '${SCRIPT_NAME} --help' to verify."
