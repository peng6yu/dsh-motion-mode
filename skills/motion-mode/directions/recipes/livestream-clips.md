---
id: livestream-clips
tier: recipe
kind: look
name: "Livestream Clips"
summary: "Cut a recorded livestream sale into short product clips: one product per clip, a real hook first, then proof, the offer and one call to action. Use for live shopping replays that must become posts or ads."
source: openmotion library/skills/openmotion-livestream-clips (Apache-2.0)
---

# Livestream Clips

Use the creator's own recording and measured speech timing. Do not place graphics over someone else's speech, and keep the face and mouth clear.

**Use for:** live shopping replays with several products that need one standalone vertical clip each.

## Look

| Element | Starting value |
| --- | --- |
| Format | 9:16, host centred, product beside the face, never over it |
| Hook | Top 12%, heavy sans, white with one yellow `#FFE14D` keyword |
| Product tag | White card lower left: name and one plain fact |
| Offer and CTA | Red bar `#FF3D5A` for the deal mechanic; white pill button for the call to action |

## Motion

- Open on the strongest spoken line about this product, verbatim, inside the first 2 s.
- Hook text pops in (scale 1.4 → 1, about 350 ms).
- Product tag slides in when the host names the product; offer bar at the move from proof to deal.
- Call to action in the last 2–3 s; pulse at most three times.

## Inputs

Required: the replay, its transcript, the product list. Optional: product photos, publishing window, price policy, target platform. Map product segments from transcript and frames, skip products whose pitch was cut off, and cut out room chatter: greetings, giveaways, stock counts, queue numbers.

## Avoid

Prices or discounts nobody said; two products in one clip; countdowns or 'today only' lines in clips posted later; banned claims for the market (miracle, cure, best ever); captions covering the product.

## Review

Each clip makes sense with no context; the hook is a real quote; every price matches the stream and the chosen price policy; product name and visuals agree.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-livestream-clips` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
