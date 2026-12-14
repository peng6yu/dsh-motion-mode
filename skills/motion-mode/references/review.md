# Review: read the frames

The renderer writes three pieces of evidence. This file turns them into a
verdict. Work top to bottom; each item has a pass condition, and an item you
could not check is an item you report as unchecked, not one you skip.

## 1. The contact sheet (12 tiles, whole film)

Read it as a storyboard first, then as a defect list.

| question | pass condition |
|---|---|
| Does the film read in order without the headline being explained? | the 12 tiles alone tell the spine: hook, promise, proof, turn, end card |
| Are there blank or near-blank tiles? | no tile is >70% one flat colour unless the plan asked for a hold |
| Is there a black gap between scenes? | the outgoing scene's last pose and the incoming scene's first pose overlap in time; no tile is fully black |
| Does anything collide mid-move? | text never crosses another text block, a rule, or the frame edge **during** the transition — check the tiles either side of a cut |
| Do three things move at once without a hierarchy? | at most one primary move per beat; secondary elements lag by `--quick` |
| Is the end card a beat, not a fade? | the last two tiles hold a full composition; nothing is mid-fade |

## 2. The poster (the held last frame)

This is the frame a platform will show.

- Headline legible at 320 px wide (thumbnail size)?
- One focal point? If the eye lands on two things, cut one.
- Colour count within the card's palette plus `brandColors`?
- Text inside the safe area — nothing within 48 px of an edge?

## 3. One full-size still per scene midpoint

| check | pass condition |
|---|---|
| Type floor | no text smaller than 30 px at 1080p; body ≥ 34 px |
| Type ceiling | headline ≥ 96 px for a 3–5 word phrase, unless the card's type table says otherwise |
| Overflow | no word is clipped, no line breaks mid-word, no box smaller than its text |
| Grid discipline | every block's edge sits on the card's grid multiple (8 px baseline, 144 px column) |
| The card's rules | the two+ rules declared in the plan are visibly satisfied (see `build.md`) |
| Brand | mark present if the brief had one, correct proportions, not recoloured |
| Contrast | body text ≥ 4.5:1 against what is behind it; headline ≥ 3:1 |
| Numbers | every number in the film appears in the brief or `plan.json`; none invented |
| Copy fidelity | on-screen words match `plan.json` exactly |

## 4. Timing, which stills cannot prove

Stills cannot verify rhythm. Two things are still checkable without watching:

- **Length.** `duration × fps` frames were encoded; the plan's `seconds` matches
  the file (the renderer prints both).
- **Entrances on the beat.** With `beat` declared, scene boundaries that fall
  off the grid produce a checker warning; fix the scene length rather than
  accepting the warning for a film that is supposed to feel rhythmic.

Everything else — does the drop land, does the turn feel earned, is 120 BPM too
fast for this idea — is a viewing check. Say so plainly in the handoff: "the
render verifies layout, legibility and timing against the plan; it cannot verify
feel, and it carries no audio."

## 5. Fix, then re-check

- Edit `index.html` (and `plan.json` if the words or timings moved).
- Re-run `node scripts/motion.mjs check plan.json`.
- Re-render the affected stills only: `--stills <scene midpoints>`.
- Re-encode only when the stills are clean.
- Keep the contact sheet from the previous version when the change is subtle;
  side by side is how you see whether a fix improved the rhythm or just moved
  a defect.

## Defect → cause table

| what you see | almost always |
|---|---|
| frame N shows the pose from N-2 | the page kept its own rAF loop, ignore `__MOTION_RENDER__` |
| everything renders in a fallback font | `font-display` not `block`, or the font path is absolute |
| a scene flashes black for one tile | two scenes both at `opacity: 0` at their boundary |
| text jitters between frames | a layout read (`getBoundingClientRect`) inside `seek` |
| the last frame is a fade to background | no hold; the end card was animated like a transition |
| a move looks "floaty" | linear or ease-in easing on something that lands |
| the film is 8 s but feels like 4 s | scenes too short for their word count; the checker should have caught it — re-read its output |
| identical frames at 30 fps | the move is shorter than one frame (`--quick` under 2 frames) |
