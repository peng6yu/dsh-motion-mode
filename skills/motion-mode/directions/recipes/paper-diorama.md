---
id: paper-diorama
tier: recipe
kind: look
name: "Paper Diorama"
summary: "Turn a history or process story into layered cut-paper diorama scenes with a slow camera push between paper planes. Use for history lessons, how-it-was-made stories and cultural explainers."
source: openmotion library/skills/openmotion-paper-diorama (Apache-2.0)
---

# Paper Diorama

**Use for:** history lessons, craft and process stories, short cultural explainers narrated by a voice.

## Look

| Element | Starting value |
| --- | --- |
| Planes | 4–6 flat paper layers per scene (sky, far hills, mid buildings, near water, foreground prop), each with a soft drop shadow, `0 10px 8px` at 35% black |
| Palette | Warm dusk set: sky `#E58E5A` to `#F6DDB2`, sea `#2C5466`, hills `#7C918F`, buildings `#C9A27E` / `#B9805F`; night shifts the sky to `#1E2F4C` |
| Texture | Fine paper grain over everything (fractal noise, multiply, about 30%) |
| Type | One display serif for chapter titles on a torn paper label, a small spaced sans kicker for era or chapter |

## Motion

- Open each scene as a pop-up: layers rise into place back to front, 280 ms apart, with a slight overshoot (700–1000 ms each).
- Move the camera slowly (6–8% push over the whole scene); nearer layers move more than far ones.
- Show change through light, not cuts: sky darkens over 2–3 s, windows switch on one by one at random 100–250 ms gaps.
- Hold each finished scene at least 1.5 s before the next pop-up.

## Inputs

Required: the narration script or topic, 3–6 key moments to stage, and the facts or dates to show. Optional: reference photos of the place or object, voice-over, music. Generated pieces go through `openmotion_media_use` then `openmotion_assets_use`; one test scene is approved before batch generation. Label generated people as generated.

## Avoid

Photo textures inside layers, more than one moving prop at a time, dates or numbers the brief does not supply.

## Review

No empty layer edges during the push; the label reads at 1× speed; one focal point per scene; light changes land on their narration line.

## Provenance

Creative direction adapted from OpenMotion's `openmotion-paper-diorama` library Skill (Apache-2.0). The
video-production instructions that bound it to OpenMotion's hosted studio were removed; what remains is
the direction this plugin can execute locally. No source code, template, media or rendered film is
included.
