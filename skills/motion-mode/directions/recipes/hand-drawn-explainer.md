---
id: hand-drawn-explainer
tier: recipe
kind: look
name: "Hand Drawn Explainer"
summary: "Make a narrated explainer in black-and-white line-art cartoon scenes with simple characters, push-ins to the detail that matters and handwritten notes. Use for everyday science, life tips and \"why does this happen\" questions."
source: openmotion library/skills/openmotion-hand-drawn-explainer (Apache-2.0)
---

# Hand-Drawn Explainer

**Use for:** everyday science, life tips, money and habit explainers narrated without a presenter.

## Look

| Element | Starting value |
| --- | --- |
| Paper | Light warm grey `#E9E9E6`, no texture beyond a faint vignette |
| Line art | Black `#1E1E1E` outlines, 3–5 px, white `#FAFAF7` fills and one or two flat greys `#C9C9C4`; no colour |
| Characters | Round heads, dot eyes, simple bodies; consistent across scenes |
| Notes | Handwritten labels and arrows on the drawing, four words or fewer |
| Captions | Small cream chip `#F7F3E3` with a thin black border at the bottom centre |

## Motion

- Reveal each new scene as a sketch: strokes draw in 0.5 s, staggered 20–40 ms, fills follow.
- Push the camera in to the detail the sentence explains (2–2.5×, 0.8–1 s ease-in-out) and pull back when it is done.
- Write notes left to right in 0.4–0.6 s after their arrow is drawn.
- Keep small acting beats between lines: a blink, a raised arm, a changed mouth.

## Inputs

Required: topic or exact script, target duration, aspect ratio. Optional: voice, existing character art. Scene illustrations and short motion clips are generated through `openmotion_media_use` → `openmotion_assets_use`: approve one scene image with a short voice sample first, then the full illustrated preview, then one animated clip, and only then the rest. Label generated characters as generated; do not draw real people.

## Avoid

Colour accents, crowded backgrounds that compete with the subject, notes that state facts the script does not, push-ins on details the narration skips.

## Review

Each scene matches its sentence; characters look the same in every scene; notes are readable at 1× speed; captions never cover the drawn subject.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-hand-drawn-explainer` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
