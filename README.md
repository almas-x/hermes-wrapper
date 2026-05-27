# hermes-wrapper

A lightweight local wrapper for running remote `hermes` over SSH.

## Install

Install to `/usr/local/bin` (default):

```bash
curl -fsSL https://almas-x.github.io/hermes-wrapper/install.sh | bash
```

Install to a custom directory (no sudo path):

```bash
curl -fsSL https://almas-x.github.io/hermes-wrapper/install.sh | INSTALL_DIR="$HOME/.local/bin" bash
```

## What It Does

- Resolves target from `HERMES_HOST` (fallback: `hermes`)
- Supports `user[:password]@host[:port]` parsing
- Handles completion passthrough (zsh/bash/fish), with zsh-specific cleanup
- Preserves remote exit codes and stderr for normal command execution

## Quick Usage

```bash
hermes status
HERMES_HOST="my-user@my-host:22" hermes logs
```

## SSH Options

Append custom SSH options with `HERMES_SSH_OPTS`:

```bash
HERMES_SSH_OPTS="-o ConnectTimeout=20" hermes status
HERMES_SSH_OPTS="-i ~/.ssh/id_ed25519 -o ProxyJump=bastion" hermes status
```

By default, `hermes-wrapper` sets `ConnectTimeout=5`, `WarnWeakCrypto=no`, and a mode-specific `LogLevel`.

`HERMES_SSH_OPTS` uses simple whitespace splitting. Paths or values containing spaces are not supported.

## Terminal Compatibility

For interactive TUI commands, `xterm-ghostty` is automatically mapped to `xterm-256color` on the remote side when needed. Override the remote `TERM` explicitly with `HERMES_TERM`:

```bash
HERMES_TERM=xterm-256color hermes model
```

## Uninstall

```bash
rm -f "$(command -v hermes)"
```
