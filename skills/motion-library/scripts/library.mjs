#!/usr/bin/env node
/**
 * Browse the OpenMotion creative-direction cards.
 *
 *   node scripts/library.mjs list [--json]
 *   node scripts/library.mjs show <id>
 *   node scripts/library.mjs grep <word> [--limit N]
 *   node scripts/library.mjs path <id>
 *
 * `list` is the cheap way to see what looks exist; `grep` searches every card's
 * text so you can find one from a half-remembered word ("neon", "countdown",
 * "editorial"). `show` prints the card itself.
 */
import fs from 'node:fs'
import path from 'node:path'

const dir = path.resolve(import.meta.dirname, '..')
const cardsDir = path.join(dir, 'cards')
const [cmd = 'list', ...rest] = process.argv.slice(2)

function catalog() {
  return JSON.parse(fs.readFileSync(path.join(dir, 'catalog.json'), 'utf8')).cards
}

function oneLine(s, n = 110) {
  const t = s.replace(/\s+/g, ' ').trim()
  return t.length > n ? t.slice(0, n - 1) + '…' : t
}

if (cmd === 'list') {
  if (rest.includes('--json')) {
    console.log(JSON.stringify(catalog(), null, 2))
  } else {
    const cards = catalog()
    for (const c of cards) console.log(`${c.id.padEnd(34)} ${oneLine(c.description)}`)
    console.log(`\n${cards.length} cards`)
  }
} else if (cmd === 'show') {
  const id = rest[0]
  if (!id) { console.error('usage: library.mjs show <id>'); process.exit(1) }
  const exact = path.join(cardsDir, id, 'card.md')
  if (fs.existsSync(exact)) {
    console.log(fs.readFileSync(exact, 'utf8'))
  } else {
    const near = catalog().filter((c) => c.id.toLowerCase().includes(id.toLowerCase()))
    console.error(`no card "${id}"${near.length ? '\ndid you mean:\n' + near.map((c) => '  ' + c.id).join('\n') : ''}`)
    process.exit(1)
  }
} else if (cmd === 'path') {
  const p = path.join(cardsDir, rest[0] ?? '', 'card.md')
  if (!fs.existsSync(p)) { console.error(`no card "${rest[0]}"`); process.exit(1) }
  console.log(p)
} else if (cmd === 'grep') {
  const limitAt = rest.indexOf('--limit')
  const limit = limitAt >= 0 ? Number(rest[limitAt + 1]) || 20 : 20
  const terms = rest.filter((r, i) => !r.startsWith('--') && !(limitAt >= 0 && i === limitAt + 1))
  if (!terms.length) { console.error('usage: library.mjs grep <word> [--limit N]'); process.exit(1) }
  const needle = terms.join(' ').toLowerCase()
  const hits = []
  for (const c of catalog()) {
    const card = path.join(cardsDir, c.id, 'card.md')
    const text = fs.readFileSync(card, 'utf8')
    const idx = text.toLowerCase().indexOf(needle)
    if (idx >= 0 || c.description.toLowerCase().includes(needle)) {
      const at = idx >= 0 ? idx : text.toLowerCase().indexOf(needle)
      const snippet = at >= 0 ? text.slice(Math.max(0, at - 60), at + 160).replace(/\s+/g, ' ') : c.description
      hits.push({ id: c.id, snippet })
    }
  }
  for (const h of hits.slice(0, limit)) console.log(`\n${h.id}\n  …${h.snippet}…`)
  console.log(`\n${hits.length} match${hits.length === 1 ? '' : 'es'}${hits.length > limit ? ` (showing ${limit})` : ''}`)
} else {
  console.error('commands: list [--json] | show <id> | path <id> | grep <word> [--limit N]')
  process.exit(1)
}
