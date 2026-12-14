---
id: whiteboard-doodle
tier: recipe
kind: look
name: "Whiteboard Doodle"
summary: "Make a narrated whiteboard-doodle explainer: simple line drawings drawn in sync with the voice and a camera that pans along one long board. Use for lessons and step-by-step processes."
source: openmotion library/skills/openmotion-whiteboard-doodle (Apache-2.0)
---

# Whiteboard Doodle Explainer

**Use for:** lessons, step-by-step processes and concept explainers narrated without a presenter.

## Look

| Element | Starting value |
| --- | --- |
| Board | Clean white, no frame |
| Drawings | Simple black line doodles (SVG paths, 3–4 px stroke), one flat accent colour for the focus object |
| Text | Handwritten-style labels, five words or fewer |
| Layout | One idea per board; boards connect left to right like a long whiteboard |

## Motion

- Draw each doodle along its path in sync with narration (0.6–1.5 s per object), labels written after the object.
- Pan the camera to the next empty area of the board instead of cutting; the board history stays visible.
- Use the accent fill only when the narration names the key object.
- Finish with a pull-back showing the whole board as the summary.

## Inputs

Required: topic or script, target duration. Optional: voice, brand accent colour. Approve the first board and a voice sample before producing the rest.

## Avoid

Detailed illustrations, more than one accent colour, drawing that starts before the narration mentions it, a hand prop that covers the drawing.

## Review

Each drawing matches its sentence; pans never lose the reader; the final pull-back is legible; total text per board stays at or under five words.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-whiteboard-doodle` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
