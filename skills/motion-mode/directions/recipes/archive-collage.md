---
id: archive-collage
tier: recipe
kind: look
name: "Archive Collage"
summary: "Make a retro biography explainer from paper-puppet cutouts, archive photos, op-art backdrops, big condensed numbers and taped notes on blueprint paper. Use for a person's life story, a founder story or a company history."
source: openmotion library/skills/openmotion-archive-collage (Apache-2.0)
---

# Archive Collage

**Use for:** biographies, founder and inventor stories, company milestones and "how it started" explainers.

## Look

| Element | Starting value |
| --- | --- |
| Paper | Cream `#EEE6D3`, navy blueprint `#1C3550` with a faint 40 px grid, torn edges between scenes |
| Accents | Mid blue `#2F6FA3` for op-art rings, mustard `#E3B23C` for result words, stamp red `#C8423A` for dates |
| Subject | Photo cutout or paper puppet with a thick white sticker outline and a soft shadow |
| Type | Condensed poster face for numbers and results (150–300 px); small tracked monospace for captions and file labels |
| Props | Taped note cards, ribbons, stamps and line-drawn schematics of the subject's work |

## Motion

- Count meaningful numbers up beat by beat (one step every 0.6–0.8 s) with a short overshoot.
- Change scene with a torn-paper sheet passing through in 0.8–1 s.
- Draw schematics along their lines in 0.6 s per part; note cards drop in with 0.4 s back-ease.
- Let the subject's object travel (a path, a launch, a delivery) to carry the story into the result word.

## Inputs

Required: the person or company, 5–8 sourced facts with dates and outcomes, narration script, aspect ratio. Optional: real archive photos (preferred), voice, music. Puppet portraits, places and props that are missing are generated through `openmotion_media_use` → `openmotion_assets_use`; one test cutout is approved before the set. Label generated people and illustrated reconstructions as generated, never as archive evidence.

## Avoid

Unsourced years or numbers, name-and-date lists with no cause and effect, generated images passed off as historical photos.

## Review

Every fact matches its source; each big number means something in the story; generated imagery is labelled; torn transitions never cover a reading line.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-archive-collage` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
