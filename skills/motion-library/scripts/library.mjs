#!/usr/bin/env node
/**
 * Browse the OpenMotion corpus that ships with this plugin.
 *
 *   node library.mjs list [--json]              creative-direction cards (104)
 *   node library.mjs show <id>                  one card, verbatim
 *   node library.mjs grep <word> [--limit N]    search card text
 *   node library.mjs path <id>                  print a card's path
 *
 *   node library.mjs corpus                     what is vendored, and how much
 *   node library.mjs studies [word] [--limit N] the 287 authored motion studies
 *   node library.mjs study <id>                 one study: style board + paths
 *   node library.mjs templates                  runnable HyperFrames templates
 *   node library.mjs template <id>              one runnable template: files + contract
 *
 * The studies are reference boards (style.json tokens, inferred timeline,
 * motion.md authoring notes) — read them to learn a look; the runnable
 * templates are playable compositions that `render-template.mjs` can film.
 */
import fs from 'node:fs'
import path from 'node:path'

const dir = path.resolve(import.meta.dirname, '..')
const root = path.resolve(dir, '../..')
const cardsDir = path.join(dir, 'cards')
const corpusDir = path.join(root, 'corpus', 'openmotion')
const catalogDir = path.join(corpusDir, 'library/templates/catalog')
const [cmd = 'list', ...rest] = process.argv.slice(2)

const readJson = (p, fallback = null) => {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')) } catch { return fallback }
}
const cards = () => readJson(path.join(dir, 'catalog.json'), { cards: [] }).cards
const studies = () => readJson(path.join(corpusDir, 'catalog.json'), { studies: [] }).studies
const templates = () => readJson(path.join(corpusDir, 'templates.json'), { items: [] }).items
const hasCorpus = fs.existsSync(corpusDir)

function oneLine(s, n = 110) {
  const t = String(s ?? '').replace(/\s+/g, ' ').trim()
  return t.length > n ? t.slice(0, n - 1) + '…' : t
}
const limitOf = (args, fallback = 20) => {
  const at = args.indexOf('--limit')
  return at >= 0 ? Number(args[at + 1]) || fallback : fallback
}
const words = (args) => {
  const at = args.indexOf('--limit')
  return args.filter((a, i) => !a.startsWith('--') && !(at >= 0 && i === at + 1))
}
const needCorpus = () => {
  if (hasCorpus) return true
  console.error('the corpus is not vendored in this install. Build it from an OpenMotion checkout:')
  console.error('  node tools/vendor-corpus.mjs --from ~/.dsh/motion/openmotion-main')
  console.error('or fetch the upstream tree first:')
  console.error('  node skills/openmotion-vendor/scripts/fetch-openmotion.mjs --dest ~/.dsh/motion')
  return false
}

if (cmd === 'list') {
  if (rest.includes('--json')) console.log(JSON.stringify(cards(), null, 2))
  else {
    for (const c of cards()) console.log(`${c.id.padEnd(34)} ${oneLine(c.description)}`)
    console.log(`\n${cards().length} cards`)
  }
} else if (cmd === 'show') {
  const id = rest[0]
  if (!id) { console.error('usage: library.mjs show <id>'); process.exit(1) }
  const file = path.join(cardsDir, id, 'card.md')
  if (fs.existsSync(file)) console.log(fs.readFileSync(file, 'utf8'))
  else {
    const near = cards().filter((c) => c.id.toLowerCase().includes(id.toLowerCase()))
    console.error(`no card "${id}"${near.length ? '\ndid you mean:\n' + near.map((c) => '  ' + c.id).join('\n') : ''}`)
    process.exit(1)
  }
} else if (cmd === 'path') {
  const p = path.join(cardsDir, rest[0] ?? '', 'card.md')
  if (!fs.existsSync(p)) { console.error(`no card "${rest[0]}"`); process.exit(1) }
  console.log(p)
} else if (cmd === 'grep') {
  const limit = limitOf(rest)
  const needle = words(rest).join(' ').toLowerCase()
  if (!needle) { console.error('usage: library.mjs grep <word> [--limit N]'); process.exit(1) }
  const hits = []
  for (const c of cards()) {
    const text = fs.readFileSync(path.join(cardsDir, c.id, 'card.md'), 'utf8')
    const idx = text.toLowerCase().indexOf(needle)
    if (idx >= 0 || c.description.toLowerCase().includes(needle)) {
      hits.push({ id: c.id, snippet: idx >= 0 ? text.slice(Math.max(0, idx - 60), idx + 160) : c.description })
    }
  }
  for (const h of hits.slice(0, limit)) console.log(`\n${h.id}\n  …${oneLine(h.snippet, 220)}…`)
  console.log(`\n${hits.length} match${hits.length === 1 ? '' : 'es'}${hits.length > limit ? ` (showing ${limit})` : ''}`)
} else if (cmd === 'corpus') {
  if (!needCorpus()) process.exit(1)
  const manifest = readJson(path.join(corpusDir, 'MANIFEST.json'), {})
  const counts = {}
  for (const entry of fs.readdirSync(corpusDir)) {
    const p = path.join(corpusDir, entry)
    if (!fs.statSync(p).isDirectory()) continue
    let files = 0
    let bytes = 0
    const walk = (d) => {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const q = path.join(d, e.name)
        if (e.isDirectory()) walk(q)
        else { files += 1; bytes += fs.statSync(q).size }
      }
    }
    walk(p)
    counts[entry] = { files, mb: +(bytes / 1048576).toFixed(1) }
  }
  console.log(JSON.stringify({
    path: corpusDir,
    studies: studies().length,
    runnableTemplates: templates().length,
    cards: cards().length,
    sizes: counts,
    skippedMedia: manifest.skippedMedia ?? {},
    upstream: manifest.upstream ?? 'https://github.com/nexu-io/openmotion',
  }, null, 2))
} else if (cmd === 'studies') {
  if (!needCorpus()) process.exit(1)
  const limit = limitOf(rest, 30)
  const needle = words(rest).join(' ').toLowerCase()
  const all = studies().filter((s) => !needle || `${s.name} ${s.summary} ${s.id}`.toLowerCase().includes(needle))
  for (const s of all.slice(0, limit)) {
    const shape = [s.canvas ? `${s.canvas.width}x${s.canvas.height}` : null, s.duration ? `${s.duration}s` : null, s.purpose].filter(Boolean).join(' · ')
    console.log(`${s.id.replace(/^motion-/, '').slice(0, 8)}  ${String(s.name).padEnd(34)} ${shape}`)
  }
  console.log(`\n${all.length} stud${all.length === 1 ? 'y' : 'ies'}${all.length > limit ? ` (showing ${limit})` : ''}`)
} else if (cmd === 'study') {
  if (!needCorpus()) process.exit(1)
  const id = rest[0]
  const s = studies().find((x) => x.id === id || x.id.endsWith(id ?? '') || x.name.includes(id ?? ''))
  if (!s) { console.error(`no study "${id}" — try: library.mjs studies <word>`); process.exit(1) }
  const base = path.join(catalogDir, s.id)
  const style = readJson(path.join(base, 'source/style.json'))
  const timeline = readJson(path.join(base, 'source/timeline.json'))
  console.log(`# ${s.name}  (${s.id})\n`)
  console.log(s.summary ? s.summary + '\n' : '')
  console.log(`canvas ${s.canvas ? `${s.canvas.width}x${s.canvas.height}` : '?'} · ${s.duration ?? '?'}s · ${s.fps ?? '?'}fps · ${s.purpose ?? ''}`)
  if (style) console.log(`\nstyle.json: ${JSON.stringify(style).slice(0, 600)}`)
  if (timeline?.narrativeStages) {
    console.log('\nnarrative stages:')
    for (const st of timeline.narrativeStages) console.log(`  ${String(st.start).padStart(6)}s  ${st.label}`)
  }
  console.log(`\nboard    ${path.relative(root, path.join(base, 'source/preview.html'))}`)
  console.log(`notes    ${path.relative(root, path.join(base, 'source/motion.md'))}`)
  console.log(`contract ${path.relative(root, path.join(base, 'source/manifest.json'))}`)
} else if (cmd === 'templates') {
  if (!needCorpus()) process.exit(1)
  for (const t of templates()) {
    const shape = [t.dimensions ? `${t.dimensions.width}x${t.dimensions.height}` : null, t.duration ? `${t.duration}s` : null].filter(Boolean).join(' · ')
    console.log(`${t.id.padEnd(18)} ${String(t.title).padEnd(22)} ${shape}  ${oneLine(t.description, 70)}`)
  }
  console.log(`\n${templates().length} runnable templates — film one with:`)
  console.log(`  node skills/motion-mode/scripts/render-template.mjs --id <id> --out film.mp4`)
} else if (cmd === 'template') {
  if (!needCorpus()) process.exit(1)
  const t = templates().find((x) => x.id === rest[0])
  if (!t) { console.error(`no template "${rest[0]}" — try: library.mjs templates`); process.exit(1) }
  const base = path.join(corpusDir, 'template-library', t.id)
  console.log(JSON.stringify({ ...t, dir: path.relative(root, base), files: listFiles(base).slice(0, 40) }, null, 2))
} else {
  console.error('commands: list | show <id> | path <id> | grep <word> | corpus | studies [word] | study <id> | templates | template <id>')
  process.exit(1)
}

function listFiles(base, out = [], prefix = '') {
  for (const e of fs.readdirSync(base, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${e.name}` : e.name
    if (e.isDirectory()) listFiles(path.join(base, e.name), out, rel)
    else out.push(rel)
  }
  return out
}
