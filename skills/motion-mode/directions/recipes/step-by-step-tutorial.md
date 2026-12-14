---
id: step-by-step-tutorial
tier: recipe
kind: look
name: "Step By Step Tutorial"
summary: "Turn one product into a short how-to: one close-up per step, a big step number, a short caption and a progress bar. Use for accessories, kitchen tools, skincare and gadgets that need a few clear steps."
source: openmotion library/skills/openmotion-step-by-step-tutorial (Apache-2.0)
---

# Step By Step Tutorial

**Use for:** product how-tos with three to five steps.

## Look

| Element | Starting value |
| --- | --- |
| Background | Warm neutral set, `#F1E9DE` wall and `#C9A47E` counter; one product in focus |
| Step badge | Large serif numeral `01`–`05` in `#2A2420` with a small caps label, top left |
| Caption | White pill `#FFFBF5`, one sans font at 32–36 px, the key words in `#C2552F` |
| Progress | One thin segment per step across the top, filling while the step plays |
| Framing | Wide establishing shot, then a tight close-up on the part that matters for each step |

## Motion

- Push in from the wide shot to each step's detail in 500–700 ms with an ease-in-out; hold the close-up while the action happens.
- Each step lasts 2–3 s. The badge rolls up and the next one rolls in (350–400 ms) on the cut.
- Show the action itself changing: a level rising, a number counting, a part clicking in.
- End on the finished result in a wider frame with a small "done" chip.

## Inputs

Required: the product, the real steps in order, and one sentence per step. Optional: brand colours, a voiceover script, own footage.

When no footage exists, generate the close-ups and the finished-result shot through `openmotion_media_use` → `openmotion_assets_use`. Approve one test image or clip with the user before generating the rest, and label any generated person as generated.

## Avoid

More than five steps, captions longer than seven words, steps the product cannot actually do, hands or faces that change between shots.

## Review

Steps appear in the real order; each caption can be read twice before the cut; the product looks the same in every close-up; the last frame shows the finished result.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-step-by-step-tutorial` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
