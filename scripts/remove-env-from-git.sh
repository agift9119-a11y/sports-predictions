#!/usr/bin/env bash
# Helper script to remove .env.local from git index and history.
# WARNING: Rewriting Git history is destructive. Read the notes in SECURITY.md before running.

set -euo pipefail

if [ ! -f .env.local ]; then
  echo ".env.local not found in working directory. Nothing to do."
  exit 0
fi

echo "Removing .env.local from current index..."
git rm --cached .env.local || true
git commit -m "chore(secrets): remove .env.local from repository" || true

echo "To purge from history, consider using the BFG or git filter-repo. Example (BFG):"
echo "  java -jar bfg.jar --delete-files .env.local"
echo "Then run: git reflog expire --expire=now --all && git gc --prune=now --aggressive"

echo "After purging, rotate any exposed credentials immediately."
