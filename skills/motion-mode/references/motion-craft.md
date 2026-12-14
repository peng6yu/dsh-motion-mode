# Motion craft

How a move reads on a 1920×1080 frame at 24–60 fps, for an agent authoring one HTML file.
Every rule resolves to a number you can check on a rendered frame or on a plan.

## 1. The beat is the unit

Work between 110 and 130 BPM. One beat is `60 / BPM` seconds. At 120 BPM a beat is
0.5 s and a half-beat is 0.25 s. Entrances land on a beat or a half-beat. Exits land on
a half-beat. Holds last whole beats.

Choose the tempo and the frame rate together. A half-beat that is not a whole number of
frames will shimmer even when the timing is right.

| BPM | beat | half-beat | whole frames at |
|---|---|---|---|
| 112.5 | 0.533 s | 0.267 s | 30 fps (16 / 8), 60 fps (32 / 16) |
| 120 | 0.5 s | 0.25 s | 24 fps (12 / 6), 60 fps (30 / 15) |
| 125 | 0.48 s | 0.24 s | 25 fps (12 / 6) |

120 BPM at 30 fps is 15 frames per beat and 7.5 per half-beat. Every second entrance
lands on a half frame, and the film reads as if it cannot keep time — with every number
on the beat.

Write every duration through the beat, never as a literal:

```css
:root {
  --beat: .5s;                 /* 60 / BPM */
  --half: calc(var(--beat) / 2);
  --quarter: calc(var(--beat) / 4);
  --ease-land: cubic-bezier(.16, 1, .3, 1);
  --ease-lift: cubic-bezier(.5, 0, .9, .4);
  --ease-lock: cubic-bezier(.2, .9, .2, 1);
}
```

**Why uneven lengths read as sloppy.** The eye phase-locks to a pulse after three or four
beats. Once locked, a cut 80 ms late does not read as slightly late; it reads as a mistake
the viewer already saw coming, and two in a row make the film amateur regardless of
content. The error is invisible in a timeline and obvious in playback.

The plan checker measures the offset in half-beat slots and warns past 0.12 of a slot —
30 ms of slack at 120 BPM, where 2.50 s sits on the beat and 2.54 s does not.

**Reading time is inside the beat budget.** A scene must last `0.5 s + 0.3 s per word`,
headline and body counted together. That is a floor, not a target — a scene shorter than
its own line is a scene the viewer did not finish. The arithmetic fixes the extremes: a
0.8 s scene holds exactly one word, an 8 s scene holds 25. Longer copy is a second
scene, not a faster read.

The rest of the budget: 2 to 8 scenes, 0.8 to 8 s each, 6 to 60 s total, headline ≤48
characters, body ≤140.

## 2. The twelve principles, translated to CSS

| principle | in CSS | what it buys |
|---|---|---|
| Anticipation | a 6–10 px counter-move, or two frames of opposite rotation, held for the first 15% of the move | the eye is told where the mass is about to go |
| Squash & stretch | `transform: scaleY(.94) scaleX(1.064)` on contact; the pair preserves area | the object reads as solid instead of as a rectangle |
| Staging | one element at full contrast, everything else at 60% or a hairline | a frame with one landing point, so motion has somewhere to resolve |
| Pose-to-pose | compute `transform` from `t`; never chain transitions | a frame becomes a pure function of time, so the render repeats |
| Follow-through | second element on the same curve, `animation-delay` +2–4 frames | one object with two velocities, not two objects |
| Slow in / out | the easing table below | a landing needs a decelerating tail to read as weight |
| Arcs | add `rotate(-1.5deg) → 0` to a `translateY`, or set `offset-path` and animate `offset-distance` | nothing photographed moves on a straight line |
| Secondary action | a shadow, rule or grain layer that travels 30% as far, 1–2 frames late | depth without a second subject |
| Timing | author in frames at the target fps, not in seconds | the frame is the only unit you can count on screen |
| Exaggeration | 1.15–1.25× the physical distance, corrected by the end of the scene | 1:1 reads as slow, not as real |
| Solid drawing | screenshot the frame at 50% of the move; it must work as a poster | a still that fails means the move was decoration |
| Appeal | one idea, one accent, one moving thing per scene | legibility with a point of view |

Pose-to-pose decides whether the film renders at all. If a value depends on the previous
frame — `el.style.transform += …` — a seek to 3.2 s disagrees with a playthrough to the
same second, and every render after the first disagrees with it.

**Easing table.** Progress numbers are measured off the curve at x = ⅓.

| what lands | curve | duration | reads as |
|---|---|---|---|
| heavy landing | `cubic-bezier(.16, 1, .3, 1)` | half-beat | 90% of the distance gone by a third of the time, then dead |
| lift off | `cubic-bezier(.5, 0, .9, .4)` | half-beat | 6% travelled by a third of the time; the mass resists |
| grid lock | `cubic-bezier(.2, .9, .2, 1)` | 3–4 frames | arrives and stays; no overshoot |
| small overshoot | `cubic-bezier(.34, 1.56, .64, 1)` | half-beat | 9.8% past the target: 4 px on a 40 px card |
| hard cut | `linear` | 1–2 frames | a shutter, not a move |
| constant rotation | `linear` | whole scene | the one honest use of linear |
| paper settle | `steps(3, end)` | half-beat | three discrete presses, no smoothing |

## 3. Weight

Mass is read from the acceleration, not from the size. A heavy object spends a long
time slow, then arrives fast and stops dead.

- **Fall** is `cubic-bezier(.55, 0, .9, .35)`: 12% of the distance at the midpoint, 42%
  by 80%. Gravity accelerates.
- **Landing** is `cubic-bezier(.16, 1, .3, 1)` over the last 3–4 frames with a 2-frame
  squash. The stop is the weight; the travel is only the setup.
- **Lift** is `cubic-bezier(.5, 0, .9, .4)`. It moves 6% of the way in the first third
  because something is lifting it.
- **Slide under friction** is ease-out with a long tail; even speed reads as a conveyor.

**Overshoot is measured in pixels, not percent.** Hold it at 4–10 px and the percentage
falls as the distance grows. A 9.8% overshoot is 4 px on a 40 px card and 88 px on a
900 px block — the card looks alive, the block visibly misses the grid.

Curves below are the `y1` in `cubic-bezier(.34, y1, .64, 1)`; overshoot is measured.

| distance | frames at 30 fps | y1 | overshoot | in px |
|---|---|---|---|---|
| 20–60 px (chip, label, numeral) | 5–6 | 1.56 | 9.8% | 2–6 |
| 200–400 px (card, panel) | 8–11 | 1.28 | 2.6% | 5–10 |
| 700–900 px (block, colour field) | 16–20 | 1.12 | 0.4% | 3–4 |

A 40 px card crosses its own width in five frames, so a 6-frame move reads as instant. A
900 px block spans half the frame: the eye tracks its leading edge from start to finish,
so anything under 16 frames strobes. Same wiggle, opposite constraints.

**Check.** Freeze the frame where the object touches down. There should be a shadow at
full length, a 5–8% squash, and no gap under the edge. If the object is still moving on
the contact frame, it has no weight.

## 4. Spacing and the grid

The frame is 1920×1080. The module is 144 px of pitch: 120 px of ink plus a 24 px
gutter. Twelve modules fit with 108 px margins on each side:

```
12 × 120 + 11 × 24 = 1704        content width
(1920 − 1704) / 2 = 108          margin
```

Twelve columns of 144 px of *ink* would be 1992 px with their gutters and cannot fit
1920, so 144 is the pitch you snap to and 120 is what you paint.

Snap with `left: calc(108px + var(--n) * 144px)` for column `n`, or inside a padded
container with `translateX(calc(var(--n) * 144px))`. A block `k` modules wide is
`k × 144 − 24` px, because it does not paint its trailing gutter: one module is 120 px,
three are 408 px.

- **48 px** minimum between the longest word and any block edge. A block can bleed off
  the frame; its text cannot.
- **30 px** type floor at 1080p, including rule plates and captions.
- **96–140 px** headline for a 3–5 word phrase. Below 96 the phrase stops being the
  subject; above 140 a 5-word phrase wraps.
- **30–44 px** body. Two sizes of body text in one film is already too many.

A 48-character headline at 96–140 px is one to two lines of a 12-module width at an
average advance near 0.5 em. Three lines is a paragraph, and needs paragraph read time.

Vertical frames re-flow the grid instead of scaling it. At 1080 wide the same module
gives 6 columns and 120 px margins: `6 × 120 + 5 × 24 = 840`, `(1080 − 840) / 2 = 120`.
Six fat columns, not twelve thin ones.

**Check.** Draw the grid over the frame at 25% opacity. Every edge that holds text
should sit on a column line or a gutter centre; an edge a few pixels off reads as
accident, and the viewer cannot say why.

## 5. Type motion

Reveal rates, at 30 fps:

| reveal | stagger | finishes |
|---|---|---|
| word by word, 5 words | 2 frames | 12–18 frames (0.4–0.6 s) |
| line by line, 2–3 lines | 1 half-beat | 1–1.5 beats |
| paragraph, 4+ lines | 1 half-beat | 2–3 beats |

Two frames per word is the ceiling. A five-word headline places its words 8 frames apart
and settles by frame 12–18; slower and the last word arrives after the viewer finished
the first. Note the distinction: the *stagger* is sub-beat, the *completion* lands on a
beat. That is what lets a reveal feel fast and still sit on the grid.

**Mask, not fade.** A wipe is `clip-path: inset(0 0 0 100%) → inset(0)` over 6–8 frames
with a hard leading edge; the eye reads an edge arriving. A fade needs 12+ frames to be
noticed and reads as unresolved even then. If a fade is the effect, it is 4 frames and
it is never the entrance.

**Never scale letters from zero.** `scale(0)` destroys the counters, the stem weights
and the sidebearings, so the letter has no mass at the moment it is most visible. Start
at `scale(.92)` behind a mask. The type is revealed, not inflated.

**Kinetic type is a layout event.** When a headline moves, the line re-flows: the block
grows, the body below shifts, the grid takes the new measure. Type that moves without
moving the layout is a decoration on top of a poster that never changed. A word leaving
frame should pull the rest of the line after it, by whole modules.

## 6. What kills a film

1. **Opacity-only transitions.** A fade is a dissolve between two stills. It carries no
   information about what the object is or where it came from.
2. **Linear easing on anything that lands.** A linear arrival stops with a velocity
   discontinuity, and the eye reads it as a slide that never finished.
3. **Three things moving at once with no hierarchy.** Two is a relationship, three is a
   crowd. If three must move, stagger them by a half-beat and give one of them the
   contrast.
4. **Scene lengths off the beat.** Covered in §1: past 30 ms of drift at 120 BPM the cut
   is on the wrong side of the pulse.
5. **Text arriving before there is a landing point.** If nothing is at rest when the
   headline appears, the eye has no place to put the fall. Hold one element — a rule
   line, a plate, a numeral — across the cut.
6. **A second palette in one scene.** One colour may arrive per scene, and it arrives as
   a block with an edge, not as a wash. Two new colours and the scene has no lead.
7. **Camera moves standing in for content.** A 4% push-in over six seconds is an apology
   for a static frame. If the frame needs to change, something in it should change.
8. **Idle loops.** Breathing, pulsing, floating-waiting motion tells the viewer nothing
   is happening. A hold is a hold: nothing moves for whole beats, and the stillness is
   the punctuation.
9. **A cut in the middle of a move.** Cutting at 60% of a slide leaves the eye tracking
   an object that no longer exists. Cut before the move starts or on the frame it lands.
10. **Type below the floor, or at 60% opacity.** A 24 px caption at 60% on a busy ground
    is unreadable at video bitrates regardless of the design.

## 7. A 6-second and a 20-second shape

Both sheets run at 120 BPM. Both pass the plan limits: scene seconds are whole beats,
reading time fits, and every scene is between 0.8 and 8 s.

**6 seconds = 12 beats, 24 fps, 144 frames.** Three scenes at 3 / 6 / 3 beats. Short open,
long body, short close — the ratio is what makes six seconds feel composed, not rushed.

| scene | in → out | s | beats | frames | what lands |
|---|---|---|---|---|---|
| open | 0.0–1.5 | 1.5 | 3 | 0–36 | word 1 on the downbeat (frame 0), word 2 at frame 6; still from 12 |
| body | 1.5–4.5 | 3.0 | 6 | 36–108 | block enters 36, travels 8 frames, lands 44, squashes to 46, shadow catches at 48; still 48–108 |
| close | 4.5–6.0 | 1.5 | 3 | 108–144 | line lands 114; nothing moves for the last 30 frames |

The lesson: the middle scene owns half the film and both outer scenes match. Even
distribution is not rhythm.

**20 seconds = 40 beats, 60 fps, 1200 frames.** Five scenes at 9 / 8 / 8 / 9 / 6 beats.
The pair of 9s brackets a pair of 8s, so the film has a centre without a symmetrical
seam.

| scene | in → out | s | beats | what lands |
|---|---|---|---|---|
| premise | 0.0–4.5 | 4.5 | 9 | grid rules draw on over a half-beat; headline words from beat 1, 4 frames apart (2 at 30 fps), settled by beat 1½; still for 7½ beats |
| claim | 4.5–8.5 | 4.0 | 8 | object A drops on beat 10, lands beat 10½; object B slides on beat 11 — never together |
| proof | 8.5–12.5 | 4.0 | 8 | block enters beat 17, crosses 4 modules, lands beat 17½, contact shadow 2 frames later |
| turn | 12.5–17.0 | 4.5 | 9 | one red field wipes in over 8 frames from beat 26; nothing else moves |
| close | 17.0–20.0 | 3.0 | 6 | last line lands beat 35; the remaining 5 beats hold still |

Read the two sheets for the same reason: entrances cluster in the first half-beat after a
downbeat, the middle of a section is a hold, and the exit is either a cut on the beat or a
held frame. Nothing is evenly spaced, and everything is on the grid.

## Checklist you can run on a contact sheet

Lay the frames out one per beat. If a frame fails an item, the fix is in the scene, not
in the exposure.

1. Every scene boundary sits on a beat line, and no scene is 2.1 s.
2. Each sampled frame works as a poster on its own — one subject, one reading order.
3. Exactly one thing is in motion per frame, or two with an obvious hierarchy.
4. No element is mid-fade at a cut; entrances are wipes, presses, drops or locks.
5. The heaviest object moved the shortest distance and stopped hardest.
6. The longest word has at least 48 px to the nearest block edge.
7. Nothing meant to be read is below 30 px or below 70% opacity.
8. The last two beats of the film are still, and the frame before the cut is settled.

Adapted from OpenMotion's build notes (Apache-2.0).
