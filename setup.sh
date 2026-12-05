#!/usr/bin/env bash
# One-command setup: creates the GitHub repo, pushes the code, adds labels and all 30 issues.
# Needs: git, GitHub CLI (https://cli.github.com). Works on macOS, Linux and Git Bash on Windows.
set -euo pipefail

REPO_NAME="${1:-bharat-utils}"

command -v git >/dev/null || { echo "❌ Please install git first: https://git-scm.com"; exit 1; }
command -v gh  >/dev/null || { echo "❌ Please install GitHub CLI first: https://cli.github.com"; exit 1; }

if ! gh auth status >/dev/null 2>&1; then
  echo "🔑 Logging you in to GitHub..."
  gh auth login
fi

GH_USER="$(gh api user --jq .login)"
echo "👤 GitHub user: $GH_USER"
echo "📦 Repo name:   $REPO_NAME"

# 1. Put your username (and repo name) into all files
FILES=$(grep -rl "YOUR_GITHUB_USERNAME" . --exclude-dir=node_modules --exclude-dir=.git --exclude=setup.sh || true)
for f in $FILES; do
  sed -i.bak -e "s/YOUR_GITHUB_USERNAME/$GH_USER/g" -e "s#/bharat-utils#/$REPO_NAME#g" "$f"
  rm -f "$f.bak"
done

# 2. Create the repo and push
if [ -z "$(git config user.email || true)" ]; then
  git config --global user.name "$GH_USER"
  git config --global user.email "$GH_USER@users.noreply.github.com"
fi
if [ ! -d .git ]; then
  git init -q
  git checkout -q -b main
fi
git add -A
git commit -q -m "chore: initial project setup" || true
gh repo create "$REPO_NAME" --public --source=. --remote=origin --push \
  --description "Tiny, zero-dependency helpers for Indian developers: PAN, GSTIN, IFSC, UPI, Aadhaar, ₹ lakh/crore, FY dates"
gh repo edit "$GH_USER/$REPO_NAME" --enable-discussions --enable-issues \
  --add-topic india --add-topic javascript --add-topic typescript \
  --add-topic good-first-issue --add-topic hacktoberfest --add-topic validation >/dev/null || true

# 3. Labels
echo "🏷  Creating labels..."
gh label create "good first issue" --color 7057ff --description "Good for newcomers" --force -R "$GH_USER/$REPO_NAME"
gh label create "help wanted"      --color 008672 --description "Extra attention is needed" --force -R "$GH_USER/$REPO_NAME"
gh label create "validator"        --color 1d76db --description "Input validation helpers" --force -R "$GH_USER/$REPO_NAME"
gh label create "formatter"        --color 5319e7 --description "Formatting helpers" --force -R "$GH_USER/$REPO_NAME"
gh label create "data"             --color 0e8a16 --description "Reference data and lookups" --force -R "$GH_USER/$REPO_NAME"
gh label create "dates"            --color fbca04 --description "Date and financial-year helpers" --force -R "$GH_USER/$REPO_NAME"
gh label create "documentation"    --color 0075ca --description "Docs and translations" --force -R "$GH_USER/$REPO_NAME"

# 4. Issues (created in order, so they get numbers #1–#30 to match the code comments)
echo "📝 Creating 30 issues..."
node -e '
  const issues = require("./issues/issues.json");
  for (const i of issues) console.log([i.title, i.file, i.labels.join(",")].join("\t"));
' | while IFS=$'\t' read -r TITLE FILE LABELS; do
  gh issue create -R "$GH_USER/$REPO_NAME" --title "$TITLE" --body-file "$FILE" --label "$LABELS" >/dev/null
  echo "   ✅ $TITLE"
  sleep 1
done

echo ""
echo "🎉 Done! Your repo: https://github.com/$GH_USER/$REPO_NAME"
echo "👉 Issues:        https://github.com/$GH_USER/$REPO_NAME/issues"
echo "👉 Next: open FRIENDS-MESSAGE.txt and start sending issue links."
