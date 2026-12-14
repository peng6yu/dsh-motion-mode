---
id: before-after
tier: recipe
kind: look
name: "Before After"
summary: "Make a before-and-after product video: show the problem, the product being used, then the visible result with a split wipe and clear labels. Use for cleaning, beauty, haircare, tools and fix-it products."
source: openmotion library/skills/openmotion-before-after (Apache-2.0)
---

# Before and After

**Use for:** products whose value is a visible change — stains removed, frizz calmed, scratches filled, rooms tidied.

## Look

| Element | Starting value |
| --- | --- |
| Frames | Same subject, same angle, same light for before and after; vertical or horizontal split |
| Labels | Small caps pills: `BEFORE` in slate `#5B6573`, `AFTER` in fresh green `#18B26B`, white text |
| Divider | 4 px white line with a round handle, soft shadow |
| Product | A clean product shot between the two halves or in the corner, 20–30% of the frame |
| Type | One plain bold sans for a 3–6 word result line |

## Motion

- Hold the before for 1–1.5 s so the problem is clear.
- Show the product in use for 1.5–2.5 s (pour, spray, brush, wipe).
- The divider wipes across in 900–1200 ms, revealing the after; a short sparkle or tick marks the end.
- End on the after with the product and the result line, held 1.5 s.

## Inputs

Required: the real product, a true description of the result. Optional: the user's own before and after footage, presenter, timing claim.

When the user has no footage, the before, use and after shots are generated through `openmotion_media_use` → `openmotion_assets_use` from the product photo. Approve one test clip first, then generate the rest with the same subject and lighting. Generated people and results are labelled as generated; never present them as a real customer.

## Avoid

Changing angle, light or subject between before and after, exaggerated results, invented time claims, beauty filters on the after only.

## Review

Before and after match framing within 5%; the change shown is the one the product claims; labels never cover the change; generated content is labelled.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-before-after` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
