---
id: ring-mask-reveal
tier: recipe
kind: look
name: "Ring Mask Reveal"
summary: "Make a flat geometric promo where circles, pills and bars act as masks that open, overlap and carry words between scenes. Use for modular or design-led SaaS products that want a clean, playful brand film."
source: openmotion library/skills/openmotion-ring-mask-reveal (Apache-2.0)
---

# Ring Mask Reveal

**Use for:** design tools, builders, modular products and brand intros with a three-word idea (for example "plan, build, ship").

## Look

| Element | Starting value |
| --- | --- |
| Palette | Ink `#24183F`, orange `#FF8A3D`, sky `#7CC4FF`, paper `#EEF0F6`; flat fills only |
| Shapes | Circles, rounded pills and full-height bars; overlaps change colour where two shapes cross |
| Type | One tight sans, 600–700 weight; words sit inside a shape and are clipped by it |
| Layout | Shapes fill most of the frame; a small logo stays top right on every scene |

## Motion

- Circles expand from points to full size in 500–700 ms with a soft overshoot, revealing the word inside.
- Three circles slide together and morph into three vertical bars (700 ms), each carrying one word.
- A bar widens to fill the frame and becomes the next background; that is the scene cut, no fades.
- Text is masked, never faded: it slides through the shape edge and is clipped by it (300–400 ms).
- End on one circle closing onto the logo, held 1.5 s.

## Inputs

Required: product name, logo, one headline and three short words or phrases that describe what it does. Optional: brand colours (keep to four), a one-line closing claim.

## Avoid

Gradients, drop shadows, more than four colours, words split across two shapes for longer than a transition, linear easing.

## Review

Each word is fully inside its shape when it holds; every scene cut comes from a shape growing, not a crossfade; text never touches the frame edge; logo is legible at the end.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-ring-mask-reveal` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
