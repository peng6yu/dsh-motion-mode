---
id: spec-sheet
tier: recipe
kind: look
name: "Spec Sheet"
summary: "Add a spec-table overlay to a presenter review: black dot-matrix table, condensed type and a red row for the spec being discussed, with values appearing as they are spoken. Use for gadget, software and pricing reviews."
source: openmotion library/skills/openmotion-spec-sheet (Apache-2.0)
---

# Spec Sheet

Use the creator's own recording and measured speech timing. Do not place graphics over someone else's speech, and keep the face and mouth clear.

**Use for:** gadget, camera, software and pricing reviews where numbers matter.

## Look

| Element | Starting value |
| --- | --- |
| Table | Black panel `#0B0B0B`, dot-matrix or monospace figures, hairline row rules `#333` |
| Type | Condensed sans in caps for labels, tabular numbers for values |
| Accent | One red highlight row, `#E5322D`, for the spec currently being discussed |
| Placement | Side panel (16:9) or lower half (9:16); the presenter stays visible |

## Motion

- Add a row the moment the spec is said: label slides in 6–8 px, value counts or flips to its final number in 300–500 ms.
- Move the red highlight to the active row; previous rows stay visible in grey.
- Comparisons use two aligned columns, never two separate tables.
- Collapse the panel when the talk moves away from specs.

## Inputs

Required: presenter recording with timings, a spec list with sources (manufacturer page, measured result or the user's own test). Optional: product image for the panel header.

## Avoid

Numbers that were not spoken or sourced, more than eight rows, animated counters on values that are not quantities, red used for anything except the active row.

## Review

Every value matches its source and the speech; units are correct; the active row changes in sync with the voice; the table never covers the face.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-spec-sheet` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
