#!/usr/bin/env node
/**
 * Fetch the full OpenMotion checkout (studio, templates, design systems,
 * components, brand kits, docs, examples) into a local cache.
 *
 * The package ships the 104 creative-direction cards as text; everything that
 * only *runs* or *renders* (the Next.js Studio, its 1,380 project templates,
 * the design-system and component libraries, the docs) is too large to ship and
 * is pulled here instead. Same upstream, one command.
 *
 *   node scripts/fetch-openmotion.mjs                 # -> ~/.dsh/motion/openmotion-main
 *   node scripts/fetch-openmotion.mjs --ref v1.2.0
 *   node scripts/fetch-openmotion.mjs --dest ./om
 *
 * IMPORTANT: this machine's HTTP(S)_PROXY poisons TLS to GitHub (cells die with
 * EOF); the download therefore runs curl with --noproxy '*'. If curl is
 * missing, it falls back to node's fetch, which does not use the env proxy.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const argv = process.argv.slice(2)
const arg = (name, fallback) => {
  const i = argv.indexOf(`--${name}`)
  return i >= 0 ? argv[i + 1] : fallback
}
const ref = arg('ref', 'main')
const force = argv.includes('--force')
const dest = path.resolve(arg('dest', path.join(os.homedir(), '.dsh', 'motion', `openmotion-${ref}`)))
const tarball = path.join(os.tmpdir(), `openmotion-${ref}.tar.gz`)
const url = `https://codeload.github.com/nexu-io/openmotion/tar.gz/refs/heads/${ref}`

if (!force && fs.existsSync(path.join(dest, 'package.json'))) {
  console.log(`already fetched: ${dest}`)
  console.log(`  ${fs.readdirSync(dest).length} top-level entries · re-run with --force to refresh`)
  process.exit(0)
}

fs.mkdirSync(path.dirname(dest), { recursive: true })

function viaCurl() {
  const r = spawnSync('curl', ['--noproxy', '*', '-fsSL', '--retry', '3', '-o', tarball, url], { stdio: 'inherit' })
  return r.status === 0
}

async function viaFetch() {
  const res = await fetch(url, { redirect: 'follow' })
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
  fs.writeFileSync(tarball, Buffer.from(await res.arrayBuffer()))
}

const t0 = Date.now()
try {
  console.log(`fetching ${url}`)
  if (!viaCurl()) {
    console.log('curl failed — falling back to node fetch')
    await viaFetch()
  }
  const size = fs.statSync(tarball).size
  console.log(`downloaded ${(size / 1048576).toFixed(1)} MB in ${((Date.now() - t0) / 1000).toFixed(0)}s`)

  console.log(`extracting into ${dest}`)
  fs.mkdirSync(dest, { recursive: true })
  const untar = spawnSync('tar', ['-xzf', tarball, '-C', dest, '--strip-components=1'], { stdio: 'inherit' })
  if (untar.status !== 0) throw new Error('tar failed')
  fs.rmSync(tarball, { force: true })

  const has = (p) => fs.existsSync(path.join(dest, p))
  console.log(`\nready: ${dest}`)
  for (const [label, p] of [
    ['studio (Next.js app)', 'studio'],
    ['library (design systems, components, brand kits, skills)', 'library'],
    ['templates (project files)', 'templates'],
    ['docs', 'docs'],
    ['examples', 'examples'],
  ]) {
    if (has(p)) console.log(`  ${label}: ${p}`)
  }
  console.log('\nRun the Studio: cd ' + path.join(dest, 'studio') + ' && pnpm install && pnpm dev')
} catch (err) {
  console.error(`\nfetch failed: ${err.message}`)
  console.error('If the network is flaky: retry, or download by hand from')
  console.error('  https://github.com/nexu-io/openmotion/archive/refs/heads/' + ref + '.tar.gz')
  console.error('and extract it into ' + dest)
  process.exit(1)
}
