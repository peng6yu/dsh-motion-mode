---
id: in-hand-product
tier: recipe
kind: look
name: "In Hand Product"
summary: "Make a close-up in-hand product clip: one hand presents the item against a clean colour backdrop, it turns gently and short benefit tags pop beside it. Use for skincare, gadgets and small products in social posts."
source: openmotion library/skills/openmotion-in-hand-product (Apache-2.0)
---

# In-Hand Product

**Use for:** small products that fit in one hand, in recommendation and launch posts.

## Look

| Element | Starting value |
| --- | --- |
| Backdrop | One saturated colour with a soft radial light, e.g. electric blue `#2F6BFF` to `#1C45C9`; or a colour taken from the packaging |
| Hand | Relaxed open palm or light pinch from the lower edge; neutral nails |
| Product | Centre of frame, filling 45–60% of the height, crisp edges, one soft highlight |
| Tags | White rounded pills, `#FFFFFF` with `#14213D` text, plain sans 600, 2–4 words each |
| Name | Bottom or top line, bold sans, high contrast to the backdrop |

## Motion

- The hand rises into frame from below in 500–700 ms and settles with a tiny overshoot.
- The product tilts ±6° over 3–4 s, as if the hand is showing it off; no full spins.
- Tags pop in one by one beside the product, 250 ms each, 400–600 ms apart.
- End on the name and one call to action held 1.5 s.

## Inputs

Required: a clear photo of the real product, product name, 2–4 true benefit lines. Optional: brand colour, price, call to action.

The hand shot is generated through `openmotion_media_use` → `openmotion_assets_use` with the user's product photo as reference. Approve one test image or clip before generating more. Generated hands and people are labelled as generated in the caption.

## Avoid

Warped fingers, the product changing shape or text between frames, more than four tags, claims the user did not supply.

## Review

Packaging text matches the real product; finger count and grip look natural in every frame; tags never cover the label; the hold on the name is readable.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-in-hand-product` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
