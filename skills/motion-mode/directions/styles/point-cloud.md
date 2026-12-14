---
id: point-cloud
tier: style
kind: style
name: "Point Cloud"
zh: "点云"
era: "2010s–today"
render: webgl
idea: "Hundreds of thousands of points scan in, align and form surfaces: the look of a 3D capture."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Point Cloud · 点云

**Idea.** Hundreds of thousands of points scan in, align and form surfaces: the look of a 3D capture.

**Render tier — `webgl`.** A WebGL look. Approximate it with Canvas/CSS and say so; do not claim the real material.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| night | `#090E18` | ground |
| ink | `#F5F5F2` | points, text |
| cyan | `#56CDDD` | scan line, measurement |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Inter 700 |
| text | Inter 400 |
| cjk | Noto Sans SC 700 |
| mono | JetBrains Mono |

## The five rules

1. Points carry the form; there are no outlines or fills.
2. A single cyan accent marks scanning and measurement.
3. Density reveals importance: the subject is dense, context is sparse.
4. Show capture as a process: scan line, alignment, then surface.
5. Label measurements in mono with thin leader lines.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- A scan line sweeps and leaves points behind it.
- Scattered points fly into lettering or an object.
- The camera orbits slowly; points twinkle by depth.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- spatial computing
- AI and 3D tools
- engineering and hardware

## Avoid

- claiming a real scan when it is a visual concept
- solid shading
- many accent colours

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.
