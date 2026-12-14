#!/usr/bin/env bash
# Publish dsh-motion-mode and push it to GitHub. Run this in a shell that can
# reach registry.npmjs.org (check: curl -sS -o /dev/null -w '%{http_code}\n' \
#   https://registry.npmjs.org/-/ping  →  expect 200).
set -euo pipefail
cd "$(dirname "$0")"

echo "== 1/3 npm publish"
npm publish --access public

echo "== 2/3 git push"
git push -u origin main
git tag v0.1.0 2>/dev/null || echo "   tag v0.1.0 已存在"
git push origin v0.1.0

echo "== 3/3 repository topic (needs gh auth)"
gh repo edit peng6yu/dsh-motion-mode --add-topic dsh-plugin || \
  echo "   topic 没设上，去 Settings → Topics 手动加一个 dsh-plugin"

echo "done. 剩下往 awesome-dsh-plugin 提 PR —— 草稿见 SUBMIT.md"
