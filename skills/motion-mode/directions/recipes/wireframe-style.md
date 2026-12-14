---
id: wireframe-style
tier: recipe
kind: look
name: "Wireframe Style"
summary: "Package a presenter video with letter-by-letter wide red keywords, small script lead-ins and quick cuts to hollow line-drawn wireframes of the objects being named. Use for tech, gear and setup talks recorded by the creator."
source: openmotion library/skills/openmotion-wireframe-style (Apache-2.0)
---

# Wireframe Style

Use the creator's own recording and measured speech timing. Do not place graphics over someone else's speech, and keep the face and mouth clear.

**Use for:** setup tours, gear talks and tech opinions with one presenter.

## Look

| Element | Starting value |
| --- | --- |
| Base | The real recording; object inserts sit on a dark teal backdrop `#10313A` |
| Keyword | Extra-wide sans in red `#E3264A`, 80–110 px, wide tracking, one or two words per beat |
| Lead-in | Small white handwritten script `#F4EFE6` above the keyword, three to five words |
| Wireframe | Hollow white line drawing `#EAF6F8`, 1.5 px strokes, mesh rings, thin grey dimension lines `#9FC3C9` with a short measurement label |

## Motion

- Keywords appear letter by letter on the spoken word: each letter pops from 30% to 100% in 200–250 ms, 50–70 ms apart.
- Cut to an object insert with a soft white flash (50% opacity, under 250 ms) when the speech names the object.
- Draw the wireframe along its strokes in 0.8–1.2 s; dimension lines follow 200–300 ms later.
- Push 3–5% on every insert; return to the presenter for the conclusion.

## Inputs

Required: the presenter's recording, its transcript with word timing, and the objects worth showing. Optional: clean photos or clips of each object to trace. Wireframes are drawn as editable SVG from those references; missing object references may be generated through `openmotion_media_use` → `openmotion_assets_use` after one test image is approved.

## Avoid

Keywords on every sentence, wireframes of objects never mentioned, measurements that were not supplied, inserts longer than their sentence.

## Review

Keywords land within ±3 frames of their spoken words; each wireframe matches its object; face and mouth stay clear; text never overlaps the drawing.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-wireframe-style` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
