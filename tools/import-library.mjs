#!/usr/bin/env node
/**
 * Import OpenMotion's `library/skills` into this plugin.
 *
 * Upstream ships 104 creative-direction skills as `<id>/SKILL.md` (+ references,
 * scripts, small assets). We keep them as *cards* under
 * `skills/motion-library/cards/<id>/` so they are data the agent loads on
 * demand, not 104 skills competing for the skill catalogue on every turn.
 *
 * Usage: node tools/import-library.mjs <path-to-openmotion-checkout>
 */
import fs from 'node:fs'
import path from 'node:path'

const src = process.argv[2]
if (!src) {
  console.error('usage: node tools/import-library.mjs <openmotion-checkout>')
  process.exit(1)
}
const skillsDir = path.join(src, 'library', 'skills')
const root = path.resolve(import.meta.dirname, '..')
const outDir = path.join(root, 'skills', 'motion-library')
const cardsDir = path.join(outDir, 'cards')

// Media that is only worth fetching with the full tree, and vendored JS bundles
// that are rebuilt by the cards that need them.
const SKIP_EXT = new Set(['.mp4', '.webm', '.mov', '.gif'])
const MAX_BYTES = 1024 * 1024

function frontmatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text)
  if (!m) return { data: {}, body: text }
  const data = {}
  let key = null
  for (const raw of m[1].split('\n')) {
    const line = raw.replace(/\s+$/, '')
    if (!line.trim()) continue
    const km = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    if (km) {
      key = km[1]
      let v = km[2].trim()
      // Strip a block-scalar indicator (`>-`, `|`, `>`) whether it stands
      // alone or shares the line with the first fragment of text.
      v = v.replace(/^[>|][-+]?\s*/, '').replace(/^-\s+/, '')
      v = v.replace(/^['"]|['"]$/g, '')
      data[key] = v
    } else if (key && /^\s+/.test(line)) {
      data[key] = (data[key] ? data[key] + ' ' : '') + line.trim()
    }
  }
  return { data, body: text.slice(m[0].length) }
}

function walk(dir, base = '') {
  const out = []
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? path.join(base, e.name) : e.name
    const abs = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...walk(abs, rel))
    else out.push({ rel, abs, size: fs.statSync(abs).size })
  }
  return out
}

fs.rmSync(cardsDir, { recursive: true, force: true })
fs.mkdirSync(cardsDir, { recursive: true })

const ids = fs
  .readdirSync(skillsDir, { withFileTypes: true })
  .filter((e) => e.isDirectory() && fs.existsSync(path.join(skillsDir, e.name, 'SKILL.md')))
  .map((e) => e.name)
  .sort()

const entries = []
let copied = 0
let skipped = 0
const skippedAssets = []

for (const id of ids) {
  const dir = path.join(skillsDir, id)
  const cardPath = path.join(dir, 'SKILL.md')
  const raw = fs.readFileSync(cardPath, 'utf8')
  const { data, body } = frontmatter(raw)
  const files = walk(dir)
  const keep = []
  for (const f of files) {
    const ext = path.extname(f.rel).toLowerCase()
    if (SKIP_EXT.has(ext) || f.size > MAX_BYTES) {
      skipped++
      skippedAssets.push(`${id}/${f.rel}`)
      continue
    }
    keep.push(f)
  }
  const dest = path.join(cardsDir, id)
  for (const f of keep) {
    const to = path.join(dest, f.rel === 'SKILL.md' ? 'card.md' : f.rel)
    fs.mkdirSync(path.dirname(to), { recursive: true })
    fs.copyFileSync(f.abs, to)
    copied++
  }
  // A card always starts with its own identity, even if upstream's frontmatter
  // was thin or absent.
  const head = `# ${data.name || id}\n\n> OpenMotion library card · upstream \`${id}\` · Apache-2.0\n\n`
  fs.writeFileSync(path.join(dest, 'card.md'), head + body.replace(/^\n+/, ''))
  entries.push({
    id,
    name: data.name || id,
    description: (data.description || '').replace(/\s+/g, ' ').trim(),
    files: keep.length,
    hasScripts: keep.some((f) => /\.(mjs|js|py|sh)$/.test(f.rel)),
    hasReferences: keep.some((f) => f.rel.includes('references')),
  })
}

fs.writeFileSync(
  path.join(outDir, 'catalog.json'),
  JSON.stringify(
    {
      source: 'nexu-io/openmotion · library/skills',
      count: entries.length,
      cards: entries,
    },
    null,
    2,
  ) + '\n',
)

const rows = entries
  .map((e) => `| \`${e.id}\` | ${e.description.split('. ')[0].slice(0, 150).replace(/\|/g, '/')} |`)
  .join('\n')

const skill = `---
name: motion-library
description: The 104 OpenMotion creative-direction cards — one per look (bubble field, stop motion, multicam edit, liquid glass logo, countdown, editorial poster, …). Load one when the user has a look in mind, or when Motion Mode's directions feel too abstract. Each card carries a Look/Motion/Type table, its own references and optional scripts.
---

# Motion library

One card per look. The catalogue is \`catalog.json\`; the cards live in
\`cards/<id>/\`.

**Use a card when** the brief names a concrete style ("make it feel like clay",
"paper stop motion", "a countdown sale"), or when the direction picked from
Motion Mode is too loose and you want a worked-out Look/Motion table.

**Don't** read a card and copy its numbers blindly: a supplied brandkit or the
user's brand wins, and the card's palette is a starting point. Cards describe
*OpenMotion Studio* projects; in Motion Mode you are writing plain HTML/CSS, so
translate — the Look table becomes your \`:root\` tokens, the Motion table becomes
your per-scene beats.

## Workflow

1. Find the card: \`node scripts/library.mjs list\` prints every id with its one-line
   description; \`node scripts/library.mjs grep "<word>"\` searches the full text.
2. Read it: \`node scripts/library.mjs show <id>\` (or open \`cards/<id>/card.md\`
   directly — it is markdown, and \`references/\` next to it holds longer notes).
3. Write the film with Motion Mode: \`plan.json\` first, \`motion.mjs check\`,
   then the HTML composition.

## The cards

| id | what it is |
| --- | --- |
${rows}

Card assets (mp4 comparisons, vendored three.js bundles, anything over 1 MB) are
not shipped in the package; \`node scripts/fetch-openmotion.mjs\` pulls the full
upstream checkout when a card needs them.
`

fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, 'SKILL.md'), skill)

console.log(`cards: ${entries.length}`)
console.log(`files copied: ${copied}  skipped (media/huge): ${skipped}`)
if (skippedAssets.length) console.log('skipped sample:', skippedAssets.slice(0, 3).join(', '))
