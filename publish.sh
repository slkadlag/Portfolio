#!/usr/bin/env bash
#
# Publish this portfolio to GitHub Pages under a personal github.com account.
#
# One-time prerequisite (interactive — opens a browser):
#   gh auth login --hostname github.com --git-protocol https --web
#
# Then run:  ./publish.sh
#
set -euo pipefail

GH_USER="slkadlag"
REPO="Portfolio"

# Pin every gh call to public github.com so this never touches a CA enterprise
# host that the CLI may also be logged into.
export GH_HOST="github.com"

echo "▶ Publishing to https://github.com/${GH_USER}/${REPO}"

if ! gh auth status --hostname github.com >/dev/null 2>&1; then
  echo "✗ Not logged in to github.com."
  echo "  Run this once, then re-run ./publish.sh:"
  echo "    gh auth login --hostname github.com --git-protocol https --web"
  exit 1
fi

# Initialise the local repo if needed.
if [ ! -d .git ]; then
  git init -b main
fi

git add -A
git commit -m "Build personal portfolio site" || echo "• Nothing new to commit"

# Create the remote repo (and push), or push if it already exists.
if gh repo view "${GH_USER}/${REPO}" >/dev/null 2>&1; then
  echo "• Repo already exists — pushing latest."
  git remote get-url origin >/dev/null 2>&1 || \
    git remote add origin "https://github.com/${GH_USER}/${REPO}.git"
  git push -u origin main
else
  gh repo create "${GH_USER}/${REPO}" --public --source . --remote origin --push
fi

# Enable Pages with GitHub Actions as the source (idempotent).
gh api -X POST "repos/${GH_USER}/${REPO}/pages" -f build_type=workflow >/dev/null 2>&1 \
  || gh api -X PUT "repos/${GH_USER}/${REPO}/pages" -f build_type=workflow >/dev/null 2>&1 \
  || echo "• Pages already configured."

echo ""
echo "✓ Pushed. The Actions workflow is building now."
echo "  Watch it:   gh run watch --repo ${GH_USER}/${REPO}"
echo "  Live soon:  https://${GH_USER}.github.io/${REPO}/"
