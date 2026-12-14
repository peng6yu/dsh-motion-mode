---
id: felt-stop-motion
tier: recipe
kind: look
name: "Felt Stop Motion"
summary: "Make warm handmade felt scenes with stitched edges, cosy props and stop-motion wobble. Use for gentle brand spots, seasonal greetings and small product stories."
source: openmotion library/skills/openmotion-felt-stop-motion (Apache-2.0)
---

# Felt Stop Motion

**Use for:** cosy brand moments, seasonal greetings and small product stories for cafés, shops and makers.

## Look

| Element | Starting value |
| --- | --- |
| Material | Wool felt: fuzzy edges, fibre texture, dashed cream stitching `#FFF4E2` 6–9 px inside each shape, soft drop shadows |
| Palette | Dusty rose wall `#E7B49B`, teal `#3E8E8A`, tomato `#C8553D`, mustard `#F2D27A`, wood `#9A6A47` |
| Props | Rounded household objects with simple happy faces; one hero object and one partner object per scene |
| Type | A rounded sans (Fredoka or similar) on stitched felt banners and badges |

## Motion

- Hold every pose for 1/12 s and add a 1–2 px wobble between poses, as if hand-placed.
- Enter with a hop (one or two bounces over 900 ms), then do one clear action: pour, wrap, open.
- Draw yarn lines (pour, steam, ribbon) as growing strokes over 500–1200 ms.
- End on a small payoff shape, such as steam that curls into a heart, held for 1 s.

## Inputs

Required: the brand or occasion, the one action to show, the line of copy. Optional: a product photo, brand colours, music. Generated pieces go through `openmotion_media_use` then `openmotion_assets_use`; one test image or clip is approved before batch generation. Label generated people as generated. Simple prop scenes can be built from code shapes instead.

## Avoid

Shiny or plastic materials, more than two moving props, real logos drawn in felt without permission, copy that promises what the brand does not offer.

## Review

Text banners are never covered by a moving prop; the wobble stays under 2 px so text stays readable; the action reads in one viewing; the payoff is on screen for at least 1 s.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-felt-stop-motion` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
