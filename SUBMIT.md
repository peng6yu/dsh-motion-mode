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
git tag v0.1.0 && git push origin v0.1.0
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

Open a PR adding one entry to the plugin list. Mirror the neighbouring lines
exactly — the list's own format wins over the draft below, and the catalog's
`description` is generated from whatever the list carries:

```markdown
- [dsh-motion-mode](https://github.com/peng6yu/dsh-motion-mode) — Motion-direction agent preset for DeepSeek Harness: Standard mode plus a film pass over OpenMotion's 119 directions and 23 style cards, a plan the checker has to pass before anything renders, a deterministic HTML composition, MP4 out. 动效模式：119 个动效方向的成片预设，先过机器校验再渲染。
```

Usually picked up within a day. Verify afterwards with `plugin_market
action=list_indexes` → add the index if the profile still has none, then
`plugin_market action=list_plugins`.

## What is already done

- `npm pack --dry-run`: 147 files, 470.4 kB packed / 899.3 kB unpacked, no
  missing entries from `files`.
- `repository`, `bugs`, `homepage`, `publishConfig.access`, and the 19 optional
  `@deepseek-ai/dsh-*` peers are in `package.json`.
- `LICENSE` (MIT for this repo) + `ATTRIBUTION.md` (OpenMotion, Apache-2.0).
- Local git repo initialised, first commit `dsh-motion-mode 0.1.0`, remote set.
