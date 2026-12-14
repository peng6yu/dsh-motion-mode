---
id: card-carousel
tier: recipe
kind: look
name: "Card Carousel"
summary: "Slide a row of bright benefit cards sideways like a carousel, each card one colour, one icon or object and two or three words. Use for product promos that list features, plans or use cases."
source: openmotion library/skills/openmotion-card-carousel (Apache-2.0)
---

# Card Carousel

**Use for:** feature round-ups, plan comparisons and "what you can do" promos with 4–8 short points.

## Look

| Element | Starting value |
| --- | --- |
| Background | Near-black `#0B0D14` stage |
| Cards | Portrait cards 3:4, radius 20 px, solid colours that rotate: tangerine `#F2643A`, violet `#5B4BF0`, mint `#1FA67A`, magenta `#E0459B` |
| Type | White bold sans, 2–4 words per card, set large; a small brand mark in one corner |
| Object | One glossy illustrated object or icon per card, centred, with soft highlight |

## Motion

- The row glides left continuously at a steady speed (one card width per 0.8–1.2 s) with gentle ease at start and end.
- The card crossing centre scales to 1.08 and lifts its shadow; others stay at 0.94.
- Each card's object turns or bobs slightly (≤8°) while centred.
- Words on the centre card stagger in by word, 80 ms apart.
- End: the row slows, the centre card expands to the end card with logo and tagline in 500 ms.

## Inputs

Required: 4–8 benefit phrases, brand name, tagline. Optional: icons or object images; glossy objects are generated through `openmotion_media_use` → `openmotion_assets_use` after one test image is approved. Brandkit colours replace the defaults.

## Avoid

Paragraphs on cards, jittery speed changes, more than four card colours, cards that repeat within one screen width.

## Review

Centre card always fully inside the frame; each card readable while centred; colours alternate without neighbours matching; motion speed steady.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-card-carousel` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
