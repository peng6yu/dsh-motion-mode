---
id: monochrome-magazine
tier: recipe
kind: look
name: "Monochrome Magazine"
summary: "Package a presenter video as a black-and-white magazine spread: alternating black and warm-white pages, giant keywords that frame the speaker, thin page furniture and an outlined closing line. Use for lifestyle, fashion and personal interviews recorded by the creator."
source: openmotion library/skills/openmotion-monochrome-magazine (Apache-2.0)
---

# Monochrome Magazine

Use the creator's own recording and measured speech timing. Do not place graphics over someone else's speech, and keep the face and mouth clear.

**Use for:** lifestyle routines, outfit and packing talks, personal stories and interview portraits.

## Look

| Element | Starting value |
| --- | --- |
| Pages | Alternate warm white `#F2EEE6` and black `#121212`; the presenter stays in full colour on both |
| Keyword | Heavy grotesque, 240–320 px, filled with footage or a colour gradient taken from the scene; sits behind the presenter's shoulders, never over the face |
| Headline | Rounded geometric sans, 56–72 px, short phrase |
| Furniture | 14 px tracked uppercase labels in the top corners (issue name, section number) and a hairline rule |
| Ending | One outlined line, 2 px stroke, no fill |

## Motion

- Wipe between black and white pages left to right in 400–500 ms on a sentence boundary.
- Slide each keyword through the frame behind the speaker over 1.8–2.4 s with a gentle ease-out; the section number changes with it.
- Small tags and numbers fade up 300 ms after the keyword.
- Reveal the closing outline line with a 0.8–1 s left-to-right wipe.

## Inputs

Required: the presenter's recording, transcript with word timing, a subject cutout or matte of the presenter (made from the recording), and 3–5 keywords that were actually said. Optional: issue name, brand signature.

## Avoid

Desaturating the presenter, a keyword per sentence, letters crossing the face, cutouts from blurry or occluded footage, labels with facts the speaker did not give.

## Review

Face fully visible in every frame; each keyword appears on its spoken word (±3 frames); page colours alternate cleanly; the cutout edge holds up at full size.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-monochrome-magazine` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
