---
id: liquid-logo
tier: recipe
kind: look
name: "Liquid Logo"
summary: "Make a logo reveal where glossy liquid drops flow in, merge and settle into the logo mark. Use for drinks, beauty, wellness and any brand with a fluid, friendly feel."
source: openmotion library/skills/openmotion-liquid-logo (Apache-2.0)
---

# Liquid Logo

**Use for:** logo openers and end cards for drinks, beauty, wellness and friendly consumer brands.

## Look

| Element | Starting value |
| --- | --- |
| Background | Deep blue `#06224A` to `#0A3C7A` gradient with soft light rays from the top |
| Liquid | Merging blobs built with an SVG goo filter (blur then alpha threshold); aqua `#3BD2FF` to blue `#1E6BFF` gradient fill; specular highlight on top |
| Mark | The logo as a solid shape that the liquid settles into; must be simple and closed |
| Wordmark | Rounded sans (e.g. Nunito 800) in white |
| Extras | A few floating bubbles at 30–50% opacity |

## Motion

- Drops enter from the frame edges and orbit the centre for 1.5–2.5 s, merging and splitting.
- They pull into the logo shape over 1–1.5 s; the goo filter makes the joins look wet.
- Swap the liquid for the crisp logo with a 300 ms crossfade so the final mark is exact.
- The wordmark rises 20 px and fades in; hold 2 s with a slow shine.

## Inputs

Required: logo (simple SVG shape works best), brand name. Optional: brand colours, tagline. Liquid is drawn in SVG; when the user wants photoreal liquid, generate one test clip through `openmotion_media_use` → `openmotion_assets_use`, get it approved before any further generation, and still finish on the exact logo.

## Avoid

Thin or detailed logos that the goo destroys, more than two liquid colours, the liquid still wobbling in the final hold.

## Review

The final logo is the exact supplied shape; blobs never cover the wordmark; motion stays smooth at 30 fps.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-liquid-logo` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
