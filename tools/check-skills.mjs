#!/usr/bin/env node
/**
 * Frontmatter gate for every skill in this package.
 *
 * A skill whose YAML frontmatter does not parse is silently dropped by DSH at
 * load time ("skill file … ignored: invalid YAML frontmatter"), so a broken
 * colon in a description can cost you the whole skill without failing anything
 * visible. This checks the three things that actually bite:
 *
 *   1. frontmatter exists and has `name` + `description`;
 *   2. no plain (unquoted, non-block) scalar contains ": " — the classic
 *      "Use when the deliverable is a video: launch teaser" mistake;
 *   3. `name` matches the directory, so `skills/<x>/` cannot drift.
 *
 * Run: node tools/check-skills.mjs        (exit 1 on any problem)
 */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const skillsDir = path.join(root, 'skills')
let problems = 0
const fail = (msg) => { problems++; console.error('✗ ' + msg) }

const dirs = fs
  .readdirSync(skillsDir, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort()

for (const dir of dirs) {
  const file = path.join(skillsDir, dir, 'SKILL.md')
  if (!fs.existsSync(file)) continue
  const text = fs.readFileSync(file, 'utf8')
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text)
  if (!m) { fail(`${dir}: no YAML frontmatter`); continue }

  const lines = m[1].split('\n')
  const fields = {}
  let key = null
  let blockIndent = null
  for (const [i, raw] of lines.entries()) {
    if (blockIndent !== null) {
      if (raw.trim() === '') continue
      const indent = raw.length - raw.trimStart().length
      if (indent > blockIndent) continue // continuation of a `>-` block
      blockIndent = null
    }
    const km = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(raw)
    if (!km) {
      if (raw.trim()) fail(`${dir}: line ${i + 2} is not a key: value pair: ${raw.trim().slice(0, 60)}`)
      continue
    }
    key = km[1]
    const value = km[2].trim()
    if (value.startsWith('>') || value.startsWith('|')) {
      blockIndent = raw.length - raw.trimStart().length
      fields[key] = '<block>'
      continue
    }
    if (!/^["']/.test(value) && value.includes(': ')) {
      fail(`${dir}: "${key}" is a plain scalar containing ": " (line ${i + 2}) — quote it or use >-`)
    }
    fields[key] = value
  }

  if (!fields.name) fail(`${dir}: frontmatter has no name`)
  else if (fields.name !== dir) fail(`${dir}: name "${fields.name}" does not match directory "${dir}"`)
  if (!fields.description) fail(`${dir}: frontmatter has no description`)
  if (!problems) console.log(`✓ ${dir}`)
}

// The 104 library cards are data, not skills: they must never look like one.
const cardsDir = path.join(skillsDir, 'motion-library', 'cards')
if (fs.existsSync(cardsDir)) {
  const strays = fs.readdirSync(cardsDir).filter((id) => fs.existsSync(path.join(cardsDir, id, 'SKILL.md')))
  if (strays.length) fail(`motion-library/cards: ${strays.length} card(s) still named SKILL.md (would register as skills): ${strays.slice(0, 3).join(', ')}`)
}

if (problems) {
  console.error(`\n${problems} problem(s)`)
  process.exit(1)
}
console.log(`\n${dirs.length} skills ok`)
