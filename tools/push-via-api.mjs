#!/usr/bin/env node
/**
 * Publish this repo's HEAD to GitHub through the REST API.
 *
 * Why: on this network `github.com:443` (the git endpoint) is throttled and
 * stalls, while `api.github.com` answers in ~700 ms. git's GnuTLS build cannot
 * push over that, so we build the same commit server-side with the Git Data API
 * (blobs → tree → commit → ref). The resulting history is a single commit, not
 * the local multi-commit log; that is the price of the endpoint that works.
 *
 * Usage:
 *   GH_TOKEN=$(gh auth token) node tools/push-via-api.mjs --repo peng6yu/dsh-motion-mode \
 *     [--branch main] [--tag v0.1.0] [--topics dsh-plugin,dsh]
 *
 * Run it with the proxy env removed (`env -u HTTP_PROXY …`); `NODE_USE_ENV_PROXY=1`
 * is set on this machine and would otherwise route fetch through the dead proxy.
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const argv = process.argv.slice(2)
const arg = (n, d) => {
  const i = argv.indexOf(`--${n}`)
  return i >= 0 ? argv[i + 1] : d
}
const repo = arg('repo') || 'peng6yu/dsh-motion-mode'
const branch = arg('branch', 'main')
const tag = arg('tag')
const topics = arg('topics')
const token = process.env.GH_TOKEN
if (!token) {
  console.error('GH_TOKEN is required (gh auth token)')
  process.exit(1)
}
const api = `https://api.github.com/repos/${repo}`
const root = path.resolve(import.meta.dirname, '..')

const headers = {
  authorization: `Bearer ${token}`,
  accept: 'application/vnd.github+json',
  'user-agent': 'dsh-motion-mode-publisher',
}

let calls = 0
// GitHub's secondary limits fire on bursts of content-creating calls, so the
// blob loop is deliberately slow: two in flight, a small gap between starts,
// and 403/429 backed off by minutes rather than seconds.
const gap = (ms) => new Promise((r) => setTimeout(r, ms))
let nextSlot = 0
async function throttle() {
  const now = Date.now()
  const at = Math.max(now, nextSlot)
  nextSlot = at + 180
  if (at > now) await gap(at - now)
}
async function call(method, url, body) {
  for (let attempt = 1; attempt <= 7; attempt++) {
    await throttle()
    calls++
    try {
      const res = await fetch(url, {
        method,
        headers: { ...headers, ...(body ? { 'content-type': 'application/json' } : {}) },
        body: body ? JSON.stringify(body) : undefined,
      })
      if (res.status === 404 && method === 'GET') return null
      if (!res.ok) {
        const text = (await res.text()).slice(0, 200)
        const retryAfter = Number(res.headers.get('retry-after') || 0)
        // 403 on this API is usually "secondary rate limit", not a permission
        // problem; 429/5xx likewise. Only 401/422 are genuinely fatal.
        if (res.status === 401 || res.status === 422) {
          throw Object.assign(new Error(`HTTP ${res.status}: ${text}`), { fatal: true })
        }
        const wait = retryAfter > 0 ? retryAfter * 1000 : Math.min(15000 * attempt, 90000)
        console.log(`  ${res.status} — waiting ${Math.round(wait / 1000)}s (attempt ${attempt})`)
        await gap(wait)
        throw new Error(`HTTP ${res.status}: ${text}`)
      }
      return res.status === 204 ? {} : await res.json()
    } catch (err) {
      if (err.fatal) throw err
      if (attempt === 7) throw err
      await gap(1000 * attempt)
    }
  }
}

const files = execFileSync('git', ['ls-files', '-s', '-z'], { cwd: root, maxBuffer: 64 << 20 })
  .toString()
  .split('\0')
  .filter(Boolean)
  .map((line) => {
    const [meta, ...rest] = line.split('\t')
    const [mode] = meta.split(' ')
    return { mode: mode === '100755' ? '100755' : '100644', file: rest.join('\t') }
  })

console.log(`repo ${repo} · branch ${branch} · ${files.length} files`)

// --- blobs -----------------------------------------------------------------
const tree = []
let done = 0
const concurrency = 2
let cursor = 0
async function worker() {
  while (cursor < files.length) {
    const entry = files[cursor++]
    const abs = path.join(root, entry.file)
    const content = fs.readFileSync(abs).toString('base64')
    const blob = await call('POST', `${api}/git/blobs`, { content, encoding: 'base64' })
    tree.push({ path: entry.file, mode: entry.mode, type: 'blob', sha: blob.sha })
    done++
    if (done % 25 === 0) console.log(`  blobs ${done}/${files.length}`)
  }
}
await Promise.all(Array.from({ length: concurrency }, worker))
console.log(`  blobs ${done}/${files.length} done`)

// --- tree / commit / ref ---------------------------------------------------
const remoteHead = await call('GET', `${api}/git/ref/heads/${branch}`)
const parents = remoteHead ? [remoteHead.object.sha] : []
const treeRes = await call('POST', `${api}/git/trees`, { tree })
const message = execFileSync('git', ['log', '-1', '--pretty=%s'], { cwd: root }).toString().trim()
const body = execFileSync('git', ['log', '-1', '--pretty=%b'], { cwd: root }).toString().trim()
const commit = await call('POST', `${api}/git/commits`, {
  message: body ? `${message}\n\n${body}` : message,
  tree: treeRes.sha,
  parents,
})
console.log(`commit ${commit.sha}`)

if (remoteHead) {
  await call('PATCH', `${api}/git/refs/heads/${branch}`, { sha: commit.sha, force: true })
} else {
  await call('POST', `${api}/git/refs`, { ref: `refs/heads/${branch}`, sha: commit.sha })
}
console.log(`refs/heads/${branch} -> ${commit.sha}`)

if (tag) {
  try {
    await call('POST', `${api}/git/refs`, { ref: `refs/tags/${tag}`, sha: commit.sha })
    console.log(`tag ${tag} -> ${commit.sha}`)
  } catch (err) {
    console.log(`tag ${tag} skipped: ${err.message.slice(0, 80)}`)
  }
}

if (topics) {
  const names = topics.split(',').map((t) => t.trim()).filter(Boolean)
  await call('PUT', `${api}/topics`, { names })
  console.log(`topics: ${names.join(', ')}`)
}

console.log(`done · ${calls} API calls`)
