# Motion phrases

One physical move, named, with the CSS that does it. Pick one per scene beat.

## Rules

- Every phrase is a pure function of `t`: the same second renders the same frame.
- No `Math.random()`. One seeded PRNG per film; every jitter derives from it.
- One phrase per scene beat, two concurrent at most.
- A phrase that only changes opacity is not a phrase.
- Every snippet runs off the composition's own clock, never a timer. Two accepted ways to
  drive it, never mixed inside one scene:
  - **write from `seek(t)`** — assign `el.style.transform` / `el.style.opacity` every frame;
    the example film does this, and every number stays greppable in the file;
  - **a paused animation** — `animation-play-state: paused` plus
    `el.style.animationDelay = (-t) + 's'`, which keeps the easing in CSS.
  Both are pure functions of `t`; `setTimeout`, frame-counting `requestAnimationFrame`
  and `Date.now()` are not.

## Place
### Grid lock
Reads as: the object stops having been placed and starts having been built.
```css
@keyframes lock { from { transform: translateX(calc(var(--n) * 144px - 12px)); } }
.plate { transform: translateX(calc(var(--n) * 144px));
         animation: lock var(--half) cubic-bezier(.2,.9,.2,1) both paused; }
```
Use for: the first entrance of anything that has to look measured, not dropped.
### Block slide by whole grid units
Reads as: re-flowed, not dragged.
```css
@keyframes slide { from { transform: translateX(calc(var(--from) * 144px)); } }
.block { transform: translateX(calc(var(--to) * 144px));
         animation: slide var(--beat) cubic-bezier(.16,1,.3,1) both paused; }
```
Use for: any horizontal move where landing between two columns would look unsure.
### Drop and squash
Reads as: a solid object arriving, then absorbing its own weight.
```css
@keyframes drop {
  0%   { transform: translateY(-40px) scale(1, 1); }
  62%  { transform: translateY(4px) scale(1.064, .94); }
  100% { transform: translateY(0) scale(1, 1); }
}
```
Use for: an object entering from above; the scale pair multiplies to 1.0, so it never inflates.
### Press down
Reads as: the block loses height by eating its own shadow.
```css
@keyframes press { to { transform: translate(4px, 4px); box-shadow: 4px 4px 0 var(--ink); } }
.button { box-shadow: 8px 8px 0 var(--ink);
          animation: press var(--quarter) cubic-bezier(.2,.9,.2,1) both paused; }
```
Use for: neo-brutalist confirm and hover states; the shadow stays a solid colour, never a blur.
### Stamp
Reads as: a mark pressed onto the sheet, slightly off-axis.
```css
@keyframes stamp { from { transform: scale(1.06) rotate(-1.5deg); } }
.mark { transform: rotate(-1.5deg);
        animation: stamp var(--quarter) cubic-bezier(.16,1,.3,1) both paused; }
```
Use for: approval, verdict, a date; 3–4 frames, and the rotation never straightens to 0°.
### Scale-up reveal from a corner
Reads as: a panel unfolding out of a point that already exists on the grid.
```css
@keyframes grow { from { transform: scale(.9); } }
.panel { transform-origin: 0 100%;
         animation: grow var(--half) cubic-bezier(.2,.9,.2,1) both paused; }
```
Use for: charts, cards, colour blocks arriving from a corner; `.9` is the floor, never `0`.

## Reveal
### Mask wipe
Reads as: an edge travelling across the frame, laying the content down behind it.
```css
@keyframes wipe { to { clip-path: inset(0); } }
.rule { clip-path: inset(0 0 0 100%);
        animation: wipe var(--half) cubic-bezier(.3,0,.1,1) both paused; }
```
Use for: a headline or a rule arriving with an edge the eye can follow; not for photographs.
### Draw on
Reads as: a line being measured rather than appearing.
```css
@keyframes draw { to { stroke-dashoffset: 0; } }
.path { stroke-dasharray: 1; stroke-dashoffset: 1;
        animation: draw var(--beat) linear both paused; }
```
Use for: rules, chart lines, underlines; set `pathLength="1"` or read `getTotalLength()`.
### Trace line
Reads as: a straightedge being pulled along an edge.
```css
@keyframes trace { to { transform: scaleX(1); } }
.trace { transform-origin: 0 50%; transform: scaleX(0);
         animation: trace var(--half) linear both paused; }
```
Use for: a measuring line, a tick scale, a column base; keep round caps off or they squash.
### Sheet peel
Reads as: a cover being lifted off the thing you were waiting to see.
```css
@keyframes peel { to { clip-path: polygon(0 0, 100% 0, 100% 100%, 40% 100%, 0 62%); } }
.sheet { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
         animation: peel var(--beat) cubic-bezier(.3,0,.1,1) both paused; }
```
Use for: a reveal behind a cover; paint a 1 px lighter edge along the crease so the fold reads.
### Spotlight iris
Reads as: attention narrowing to one thing, then widening.
```css
@keyframes iris { to { mask-size: 220% 220%; } }
.spot { mask-image: radial-gradient(circle at 50% 55%, #000 0 40%, transparent 41%);
        mask-size: 0% 0%; mask-position: 50% 55%; mask-repeat: no-repeat;
        animation: iris var(--half) linear both paused; }
```
Use for: one claim in a busy frame; the circle must end wider than it. Safari needs `-webkit-mask-*`.
### Colour field wipe
Reads as: a plane of colour taking the frame, edge first, with nothing decelerating.
```css
@keyframes field { to { clip-path: inset(0); } }
.field { background: var(--red); clip-path: inset(0 100% 0 0);
         animation: field var(--half) linear both paused; }
```
Use for: the one colour entrance a scene is allowed; linear because a shutter does not brake.

## Type
### Type give-way
Reads as: the old line stepping down as the new one takes its place.
```css
@keyframes give { to { transform: translateY(-.62em); opacity: 0; } }
.out { animation: give var(--half) cubic-bezier(.4,0,.9,.4) both paused; }
.in  { animation: give var(--half) cubic-bezier(.16,1,.3,1) reverse both paused; }
```
Use for: a two-line headline that replaces itself; the `.62em` is one line box, so the block
never jitters.
### Number roll
Reads as: a mechanical counter arriving at its value.
```css
@keyframes roll { to { transform: translateY(calc(var(--d) * -1em)); } }
.reel span { font-variant-numeric: tabular-nums;
             animation: roll var(--half) cubic-bezier(.2,.9,.2,1) both paused; }
```
Use for: a digit changing in a stat; `.reel` is `height: 1em; overflow: hidden`, `--d` the digit.
### Counter tick
Reads as: a value climbing while you watch it.
```js
const k = Math.min(1, Math.max(0, (t - t0) / dur)), s = 1 - Math.pow(1 - k, 3);
el.textContent = Math.round(a + (b - a) * s).toLocaleString('en-US');
```
Use for: one number during one beat; keep the box tabular and wide enough for the last value.

## Material
### Card flip
Reads as: the same object turned over, not a cross-fade between two objects.
```css
@keyframes flip { to { transform: rotateY(180deg); } }
.card { transform-style: preserve-3d;
        animation: flip var(--beat) cubic-bezier(.4,0,.2,1) both paused; }
.face { backface-visibility: hidden; }
```
Use for: before/after, question/answer. The back face is pre-rotated `rotateY(180deg)` and the
parent needs `perspective: 1200px`, or the turn reads as a squeeze.
### Hinge drop
Reads as: a panel hanging from one corner and falling into place.
```css
@keyframes hinge { from { transform: rotate(-6deg); } }
.leaf { transform-origin: 100% 0; transform: rotate(0deg);
        animation: hinge var(--beat) cubic-bezier(.5,0,.9,.4) both paused; }
```
Use for: a flap, a menu, a torn corner; add a one-frame settle so the contact edge snaps.
### Column collapse
Reads as: a chart clearing itself, bar by bar.
```css
@keyframes collapse { to { transform: scaleY(.02); } }
.col { transform-origin: 50% 100%;
       animation: collapse var(--quarter) cubic-bezier(.5,0,.9,.4) both paused; }
```
Use for: clearing bars or a stack before the next value; stagger the columns by 2 frames,
never together.
### Register shift
Reads as: two ink passes that do not quite line up, settling into register.
```css
@keyframes reg { from { transform: translate(3px, -2px); } }
.ink { mix-blend-mode: multiply;
       animation: reg var(--half) cubic-bezier(.2,.9,.2,1) both paused; }
```
Use for: riso and overprint directions; the 3 px offset is the whole joke, so keep it under 5 px.
### Tape slap
Reads as: a label stuck on by hand, torn on one edge.
```css
@keyframes slap { from { transform: rotate(-2.2deg) scale(1.02); } }
.tape { transform: rotate(-1deg);
        animation: slap var(--quarter) cubic-bezier(.34,1.28,.64,1) both paused;
        clip-path: polygon(2% 0, 100% 4%, 98% 100%, 0 96%); }
```
Use for: annotations, prices, callouts; the torn clip-path is what stops it reading as a sticker.
### Cut paper settle
Reads as: a shape laid down in three presses, not one glide.
```css
@keyframes settle { from { transform: translateY(-14px) rotate(-2.4deg); } }
.shape { transform: rotate(-1deg); filter: drop-shadow(4px 6px 0 rgb(0 0 0 / .18));
         animation: settle var(--quarter) steps(3, end) both paused; }
```
Use for: mid-century and collage directions; `steps(3, end)` is the paper, not a style choice.
### Sunburst rotate
Reads as: a deco ground turning slowly enough to stay a ground and not an event.
```css
@keyframes turn { to { transform: rotate(1turn); } }
.burst { background: repeating-conic-gradient(from 0deg, var(--red) 0 6deg, transparent 6deg 12deg);
         animation: turn 8s linear infinite paused; }
```
Use for: art deco grounds. 8 s per turn is 1.5°/frame at 30 fps; faster strobes.
### Liquid displacement
Reads as: something glassy passing in front of the image and bending it.
```css
@keyframes pool { to { mask-position: 50% 50%; } }
.pool { backdrop-filter: blur(6px) saturate(1.4); mask-size: 140% 140%;
        mask-image: radial-gradient(60% 40% at 50% 50%, #000 40%, transparent 70%);
        animation: pool var(--beat) cubic-bezier(.3,0,.1,1) both paused; }
```
Use for: a lens, a glass, a water edge. `backdrop-filter` re-samples the frame every frame: keep
the area under a quarter of the frame, never stack two, and note that a `url(#svgFilter)` inside
`backdrop-filter` is not portable — the mask carries the motion, not the filter.
