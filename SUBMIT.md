# Submitting dsh-motion-mode

Two things have to happen for the market to list this plugin, and both need a
working route to the outside world (npm + GitHub). This file records the exact
steps so they can be run in one sitting when that route exists.

## 1. npm publish

```bash
cd od-motion-preset
npm publish --access public          # tarball already validated: 147 files, 470 kB
```

`.github/workflows/publish.yml` does the same on a `v*` tag push, from GitHub's
own network, with `NPM_TOKEN` as a repository secret — use it when the local
machine still cannot reach `registry.npmjs.org`.

Name check: `dsh-motion-mode` does not appear in the 16,415-repo dsh-plugin
registry snapshot (`~/.dsh/dsh-recommend/registry.json`), so the name looks
free. If npm answers 403 "name taken", rename to `dsh-motionmode` or
`@peng6yu/dsh-motion-mode` (a scope needs `publishConfig.access: public`, which
is already set).

## 2. GitHub repository

```bash
git push -u origin main              # remote already set to github.com/peng6yu/dsh-motion-mode.git
git tag v0.3.0 && git push origin v0.3.0
```

Then set the repository **topic** to `dsh-plugin` (Settings → Topics, or
`gh repo edit --add-topic dsh-plugin`). The topic is what
[`dsh-recommend`](https://github.com/zp-home/dsh-recommend) crawls daily to
build its ranked registry; without it the repo is invisible to `rank_plugins`.

## 3. Market listing

The market app does not read its catalog from GitHub directly: it fetches
`https://awesome-dsh-plugin.com/plugins.json`, which CI rebuilds from the
curated [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)
list. Listing means **one PR there** — not a PR against the market app
(`dshmarket` README: "This repo is the market app, not the catalog").

The submission is a single file, `data/plugins/peng6yu__dsh-motion-mode.yml`
(the file name must slugify to the URL). The format, per that repo's
`contributing.md`:

```yaml
url: https://github.com/peng6yu/dsh-motion-mode
name: peng6yu/dsh-motion-mode
category: workflow        # enum: agi ui usage theme model identity session
                          # memory tools wsl browser vision voice docs skill
                          # workflow git notify dev security remote market fun
description:
  en: <one line, ends with a period, no superlatives, no ": ">
  zh: <optional>
icon: https://raw.githubusercontent.com/peng6yu/dsh-motion-mode/main/assets/icon-180.png
```

`icon` must be a **raster** image (png/jpg/webp) served from GitHub — vectors
are refused, which is why `assets/icon-180.png` exists next to `icon.svg`.
`dsh.bundle.patch` in `package.json` is also checked; it is present.

CI gates visible in the PR template: one file only, `dsh.bundle` declared, a
`dsh-plugin` topic, a fitting category, and a **repo at least a day old** (that
one re-runs itself and clears on its own; no resubmission needed).

## What is already done

- Published: **`dsh-motion-mode@0.3.0`** on npm — 16,183 files, 143.5 MB tarball (252.7 MB unpacked: the entire OpenMotion checkout)
  (104 OpenMotion cards + the corpus fetcher, 8.8 MB unpacked).
- Repo: **https://github.com/peng6yu/dsh-motion-mode** — 530 files on `main`,
  tag `v0.3.0`, topics `dsh-plugin dsh agent-preset deepseek-harness video`.
- Market PR: **https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/23122**
  (branch `add-dsh-motion-mode` on a fork). Waiting only on the repo-age gate.
- `ATTRIBUTION.md` covers the copied cards (Apache-2.0) separately from this
  repo's own MIT; `licenses/Apache-2.0.txt` ships the upstream licence text.
- `npm run check` (`tools/check-skills.mjs`) gates every skill's frontmatter —
  a plain YAML scalar containing `: ` silently makes dsh drop the whole skill.

## How the push actually happens

`github.com:443` is blocked on this machine (GnuTLS `recv error` / connect
timeout), while `api.github.com` and `raw.githubusercontent.com` answer fine. So
`git push` cannot be used here; the repo is published through the REST Git Data
API by `tools/push-via-api.mjs` (stages every `git ls-files` entry as a blob,
then one tree/commit/ref update, parents at the current `main`).

```bash
export TOKEN="$(gh auth token)"
node tools/push-via-api.mjs                       # commit + move refs/heads/main
GH=… node tools/push-via-api.mjs --tag v0.3.0     # annotate the release
```

It keeps its own history on the remote (each run is one commit), so the remote
`main` and this working tree diverge in *history* while agreeing on *content*.
`git fetch` is useless here too; read the remote state from the API.

## Next release

1. Bump `version` in `package.json`.
2. `npm run check && npm pack --dry-run` — confirm the file count and that no
   skill lost its frontmatter.
3. `env -u HTTP_PROXY -u HTTPS_PROXY -u ALL_PROXY -u http_proxy -u https_proxy -u all_proxy npm publish --access public`
   (the proxy tourniquet is required: the environment's proxy vars point at a
   dead upstream and make npm hang for minutes before failing).
4. `node tools/push-via-api.mjs --tag vX.Y.Z`.
