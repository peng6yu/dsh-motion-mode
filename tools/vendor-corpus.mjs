#!/usr/bin/env node
/**
 * Vendor OpenMotion's motion corpus into `corpus/openmotion/`.
 *
 * The upstream tree (nexu-io/openmotion) is 267 MB, most of it video and
 * images. What an agent actually needs offline is the *authored* part: the
 * 287 motion studies, the runnable template library, the component and brand
 * kits, the design craft notes and the writing skills. This copies those and
 * leaves the heavy media to `skills/openmotion-vendor/scripts/fetch-openmotion.mjs`.
 *
 *   node tools/vendor-corpus.mjs --from /tmp/omx/openmotion-main
 *   node tools/vendor-corpus.mjs --from … --force
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const argv = process.argv.slice(2);
const arg = (name, fallback = null) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : fallback;
};
const from = path.resolve(arg('--from', process.env.OPENMOTION_SRC || path.join(process.env.HOME, '.dsh/motion/openmotion-main')));
const dest = path.join(root, 'corpus', 'openmotion');
const force = argv.includes('--force');

const DIRS = [
  'library/templates/catalog',
  'library/design',
  'library/design-systems',
  'library/components',
  'library/brand-kits',
  'library/skills',
  'template-library',
  'examples',
];

const SKIP_EXT = new Set(['.mp4', '.webm', '.mov', '.m4a', '.wav', '.mp3', '.glb', '.hdr', '.exr', '.zip', '.tgz', '.gz', '.psd', '.sketch', '.fig']);

if (!fs.existsSync(from)) {
  console.error(`no OpenMotion checkout at ${from}`);
  console.error('fetch it first:  node skills/openmotion-vendor/scripts/fetch-openmotion.mjs --dest ~/.dsh/motion');
  process.exit(1);
}
if (fs.existsSync(dest) && !force) {
  const n = fs.readdirSync(dest).length;
  console.log(`${path.relative(root, dest)} already holds ${n} entries — pass --force to rebuild`);
  process.exit(0);
}

const stats = { files: 0, bytes: 0, skipped: {} };
const skip = (ext, bytes) => {
  const s = (stats.skipped[ext] ||= { files: 0, bytes: 0 });
  s.files += 1;
  s.bytes += bytes;
};

function copyDir(rel) {
  const src = path.join(from, rel);
  if (!fs.existsSync(src)) {
    console.warn(`  missing upstream dir: ${rel}`);
    return;
  }
  fs.cpSync(src, path.join(dest, rel), {
    recursive: true,
    filter: (p) => {
      const name = path.basename(p);
      if (name === 'node_modules' || name === '.git') return false;
      const st = fs.statSync(p);
      if (st.isDirectory()) return true;
      const ext = path.extname(name).toLowerCase();
      if (SKIP_EXT.has(ext)) {
        skip(ext, st.size);
        return false;
      }
      stats.files += 1;
      stats.bytes += st.size;
      return true;
    },
  });
}

console.log(`vendoring ${from}\n        → ${path.relative(root, dest)}`);
for (const d of DIRS) copyDir(d);

// One index over the 287 studies so `library.mjs templates` needs no parsing.
const catalogDir = path.join(dest, 'library/templates/catalog');
const studies = [];
if (fs.existsSync(catalogDir)) {
  for (const id of fs.readdirSync(catalogDir).sort()) {
    if (!id.startsWith('motion-')) continue;
    const dir = path.join(catalogDir, id);
    if (!fs.statSync(dir).isDirectory()) continue;
    let meta = {};
    try { meta = JSON.parse(fs.readFileSync(path.join(dir, 'template.json'), 'utf8')); } catch {}
    let man = {};
    try { man = JSON.parse(fs.readFileSync(path.join(dir, 'source/manifest.json'), 'utf8')); } catch {}
    const orig = (meta.entry && meta.entry.original) || meta.original || {};
    studies.push({
      id,
      name: orig.templateName || meta.name || id,
      summary: String(orig.styleDescription || orig.description || meta.description || '').slice(0, 400),
      tags: orig.motionTags || null,
      canvas: man.canvas || null,
      fps: man.fps ?? null,
      duration: man.durationSeconds ?? null,
      purpose: man.purpose || null,
      entry: `corpus/openmotion/library/templates/catalog/${id}/source/preview.html`,
    });
  }
}
fs.writeFileSync(path.join(dest, 'catalog.json'), JSON.stringify({
  source: 'nexu-io/openmotion',
  license: 'Apache-2.0 (code) — reference media keeps its original rights',
  generated: new Date().toISOString(),
  studies,
}, null, 2) + '\n');

const runnable = [];
const libDir = path.join(dest, 'template-library');
if (fs.existsSync(libDir)) {
  for (const id of fs.readdirSync(libDir).sort()) {
    const file = path.join(libDir, id, 'registry-item.json');
    if (!fs.existsSync(file)) continue;
    try {
      const item = JSON.parse(fs.readFileSync(file, 'utf8'));
      runnable.push({
        id,
        title: item.title || id,
        description: item.description || '',
        dimensions: item.dimensions || null,
        duration: item.duration ?? null,
        entry: `corpus/openmotion/template-library/${id}/index.html`,
      });
    } catch {}
  }
}
fs.writeFileSync(path.join(dest, 'templates.json'), JSON.stringify({ source: 'nexu-io/openmotion/template-library', items: runnable }, null, 2) + '\n');

const manifest = {
  upstream: 'https://github.com/nexu-io/openmotion',
  copiedDirs: DIRS,
  files: stats.files,
  bytes: stats.bytes,
  skippedMedia: stats.skipped,
  studies: studies.length,
  runnableTemplates: runnable.length,
  generated: new Date().toISOString(),
};
fs.writeFileSync(path.join(dest, 'MANIFEST.json'), JSON.stringify(manifest, null, 2) + '\n');

const mb = (n) => `${(n / 1048576).toFixed(1)} MB`;
console.log(`\n${stats.files} files, ${mb(stats.bytes)}`);
console.log(`${studies.length} motion studies, ${runnable.length} runnable templates`);
const skipped = Object.entries(stats.skipped).sort((a, b) => b[1].bytes - a[1].bytes);
if (skipped.length) {
  console.log(`skipped media (fetch with openmotion-vendor): ${skipped.map(([e, s]) => `${e} ${s.files}×${mb(s.bytes)}`).join(', ')}`);
}
