# The example film

One finished film, small enough to read in a sitting. It is here so you can see
what "done" looks like before you build your own — and so you can check a change
to the skill against something real.

```
swiss-grid/
  plan.json     the film as data: 4 scenes, 10.5 s, 120 BPM, style card `swiss`
  index.html    the composition: one fixed stage, one seek(t), no libraries
  out/
    film.mp4      1920×1080 · 30 fps · 10.5 s
    poster.jpg    the last frame (the end card's hold)
    contact.jpg   12 frames across the whole film
```

## What it demonstrates

| the skill's rule | where you see it in `index.html` |
|---|---|
| the beat is the unit | `--beat: .5s`, every start time is a multiple of a half-beat |
| layout facts, not captions | the eleven gutter rules are elements placed from `PITCH`, not a background image |
| pose to pose | `seek(t)` computes the pose; no tween state is carried between frames |
| hard cuts | one scene is visible at a time, switched at the boundary; no cross-fade |
| motion carries the idea | the red column's arrival *is* the point of scene 3 — the type does not move with it |
| the end card holds | last element lands at 1.05 s into a 2.5 s card, so 1.4 s of stillness |

The film also obeys the `swiss` card: palette, one family, flush-left blocks,
one red, facts first. Read the card at
`../directions/styles/swiss.md` and check it against the frames.

## Reproduce it

```bash
cd swiss-grid
node ../../scripts/motion.mjs check plan.json          # the plan is legal
node ../../scripts/render.mjs index.html --out out     # film + poster + sheet
```

Both scripts are plain Node with no dependencies; the renderer needs Chrome and
ffmpeg on PATH. `out/` is committed so the film can be watched without a render,
and safe to delete.

## Make your own from it

```bash
node ../../scripts/motion.mjs init my-film --direction swiss
```

That writes a fresh `plan.json` + starter `index.html` for the same direction.
Change the spine first (`references/action-script.md`), then the plan, then the
poses — the order matters, because the checker can only check what the plan says.
