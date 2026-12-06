#!/usr/bin/env bash

# Install the agentic skills onto this machine with the cross-harness
# `skills` CLI, which reads the Agent Skills format directly from this
# GitHub repo (no clone needed).
#
# Requires Node.js >= 22.20 (for npx).
# Env overrides: AGENTIC_REPO (default giovannibaratta/agentic),
#                AGENTIC_TAG  (pin a release, e.g. AGENTIC_TAG=v1.0.0)

set -euo pipefail

REPO="${AGENTIC_REPO:-giovannibaratta/agentic}"
SOURCE="$REPO${AGENTIC_TAG:+@$AGENTIC_TAG}"

if ! command -v npx >/dev/null 2>&1; then
  echo "error: npx not found — install Node.js >= 22.20 first (https://nodejs.org)" >&2
  exit 1
fi

exec npx skills add "$SOURCE" --all -g -y
