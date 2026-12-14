#!/usr/bin/env bash
# Publish dsh-motion-mode and push it to GitHub.
#
# On this machine registry.npmjs.org works only without the proxy variables
# (they point at a dead upstream, which makes npm hang for minutes), and
# github.com:443 is blocked outright — so the repo is pushed through the REST
# Git Data API instead of `git push`. See SUBMIT.md.
set -euo pipefail
cd "$(dirname "$0")"

VERSION="$(node -p "require('./package.json').version")"
export TOKEN="${TOKEN:-$(gh auth token)}"

echo "== 1/3 checks"
npm run --silent check
npm pack --dry-run 2>&1 | tail -3

echo "== 2/3 npm publish ${VERSION}"
if npm view "dsh-motion-mode@${VERSION}" version >/dev/null 2>&1; then
  echo "   ${VERSION} 已经在 npm 上了，跳过"
else
  env -u HTTP_PROXY -u HTTPS_PROXY -u ALL_PROXY \
      -u http_proxy -u https_proxy -u all_proxy \
      npm publish --access public
fi

echo "== 3/3 push to GitHub (REST API, git push is blocked here)"
node tools/push-via-api.mjs --tag "v${VERSION}"

echo "done. 市场条目：data/plugins/peng6yu__dsh-motion-mode.yml in awesome-dsh-plugin —— 见 SUBMIT.md"
