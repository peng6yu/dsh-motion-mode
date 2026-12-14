# Action script: the words before the CSS

Stage 2 of a motion pass. You write the film as words and beats, check them with
`node scripts/motion.mjs check plan.json`, and only then open a single HTML file.

A script is not a treatment, a storyboard or a shot list for a crew. It is the
smallest set of decisions that makes the composition mechanical: one idea, one
sentence per scene, one physical move per scene, one length per scene. If a
decision does not change what appears on screen, it does not belong in the plan.

## The spine

A 6–20 s film carries exactly one idea. Write it as one sentence the viewer
should be able to repeat out loud after a single viewing:

> A full-size desk folds flat in one motion.

That sentence is the spine. Every scene either states it, proves it, or turns it.
If you cannot write it in one sentence, you have a topic, not a film.

The four-part shape, in order:

| beat | does | fails when |
|---|---|---|
| hook | puts one concrete thing on screen and names the subject | it needs a second sentence to make sense |
| promise | says what will be true by the end | it is a category ("smarter work") instead of an outcome |
| proof | shows the mechanism, the number, or the before/after | it asserts what the hook already asserted |
| turn | changes what the viewer thought the film was about | it adds a second idea instead of turning the first |

The end card is a fifth scene with a different job; see **The last frame**.

**Two ideas read as two films glued together.** The seam is always visible: the
viewer finishes film one, then has to load a new subject, and the remaining
seconds are spent re-orienting instead of landing. If both ideas are real, cut
one. If you cannot cut either, you have two films and one of them is the sequel.

## Word budget

Count the words the viewer must read: headline plus body. Eight to fourteen
words per scene at two to three seconds. Reading time is `0.5 + 0.3 × words`:
0.5 s for the eye to find the line, 0.3 s per word to read it. The checker
enforces this per scene and refuses a plan where the line outlasts the scene.

| words | reading time | usual scene length |
|---|---|---|
| 4 | 1.7 s | 2.0 s |
| 6 | 2.3 s | 2.5 s |
| 8 | 2.9 s | 3.0 s |
| 10 | 3.5 s | 3.5 s |
| 12 | 4.1 s | 4.5 s |
| 14 | 4.7 s | 5.0 s |

Nine words is 3.2 s of reading time. Give that scene 3.5 s anyway: the formula
prices the words, not the arrival of the image. The image needs its own beat
after the last word lands, and a scene that ends on the exact frame the sentence
finishes reads as a cut mid-thought.

Cut the sentence, not the hold: kill the article, kill the adverb, keep the
number. An adverb is the writer asking to be believed. A fragment on screen is
fine; a vague one is not.

| before | words | after | words |
|---|---|---|---|
| It takes about four minutes to export the whole thing. | 11 | Export: four minutes. | 3 |
| We have made search dramatically faster. | 6 | Search is 6× faster. | 5 |
| A brand-new way to organize all of your files. | 9 | Six files. One folder. | 4 |

The third row shows the pattern that survives compression: two concrete nouns
and a full stop.

## Writing the headline

The headline is the one line the viewer reads if they read nothing else.

- **Concrete nouns.** Things you could photograph: desk, hinge, invoice, train.
  Not "solutions", "experiences", "workflows".
- **One number, if it is true.** A count of what is on screen is always true
  ("three latches"). A performance claim is only true if the brief supplies it.
- **No slogan grammar.** "Empower your workflow" is verb + abstract noun +
  possessive. It fits any product, which is how you know it says nothing.
- **48 characters maximum.** The checker counts characters, not words. Long
  headlines do not wrap gracefully at 1920×1080; they shrink and lose the
  hierarchy the direction depends on.

| headline | chars | verdict |
|---|---|---|
| Twelve files. One folder. | 25 | good — two countable nouns, one number, readable as a still |
| A render takes 40 seconds. | 26 | good — subject, verb, number; nothing to interpret |
| Empower your workflow | 20 | bad — abstract verb and noun; belongs to any product |
| The future of collaboration, reimagined for teams that move fast | 63 | bad — over the limit, three adjectives, no object on screen |

Both bad examples fail for the same reason: nothing in them can be drawn. A
headline you cannot illustrate is a headline you will end up animating instead.

Write the body second, and only if the headline leaves a question. Body is where
the qualifier goes ("concept demo", "beta", "one room, forty seats"), never a
second claim.

## The turn

The turn is where the film changes its mind. Put it at 60–70% of the runtime. A
12 s film turns at 7.2–8.4 s. Before the turn the viewer is accumulating; after
it they are re-reading what they already saw.

Three turn types, one line each:

| type | move | example |
|---|---|---|
| scale | the same object at a different size | the folded desk is a thumbnail; the turn pulls back to a room |
| contrast | the opposite state of the same subject | "No latches." → the hinge opens with one hand |
| reveal | the frame was showing part of a larger thing | the grid was one panel of a twelve-panel sheet |

Rules that keep a turn from becoming a second film:

- The turn re-uses an object, word or shape the viewer has already seen. A new
  subject at 70% is a new film.
- The turn is one scene, not a montage. Two seconds is enough.
- The turn must be visible with the sound off and at thumbnail size. If it only
  works because the headline says "but", it is not a turn. Do not turn twice: a
  second reversal in a 20 s film reads as a list.

## The last frame

The end card is the only scene whose job is not the idea. It carries two things:

1. **One line** — the name, the date, the address, the version.
2. **One action** — what the viewer does next, in the imperative.

"OpenMotion" or a brand mark belongs here because the end card is the frame that
persists: it is the thumbnail a platform picks, the frame a loop returns to, and
the only frame a viewer can screenshot without pausing mid-sentence. Put the
name where the eye already is, at the size the type system already uses.

**A fade to black is a wasted beat.** It spends screen time showing nothing,
strands the loop on an empty frame, and removes the still that would have carried
the brand. Cut to the end card, hold it, stop.

**The 1-second hold rule.** The final frame holds for at least one second with
nothing moving. No drift, no breathing scale, no cursor blink. That second is
what makes the last line readable and what lets a looping player land without a
jolt. If the hold feels long, the film is working.

## Voice and truth

Never invent a quote, number, date, spec, or customer name. Not as a placeholder,
not as "for example", not in a scene you intend to rewrite later — placeholders
survive to the render more often than anyone plans.

When the brief has no number, write without one. "Folds flat" is a claim you can
show. "Folds 40% thinner" is a claim someone has to defend. If the brief gives a
number, use it exactly, with its unit and its baseline; a number without a
baseline is a decoration.

When one missing fact blocks the film, ask one question and keep working:

> "What is the actual on-time rate — the film needs one number, and I will not
> put a placeholder on screen."

Do not ask three questions, and do not stall: write the film so it works
without the fact, mark the gap in the handoff, swap the number in later.

## Beat sheet format

The plan file is the beat sheet: one row per scene, readable by someone who has
not seen the brief. A 12 s film, 120 BPM, direction `swiss`. The numbers in it
are counts of what the film shows, not performance claims.

| scene id | seconds | headline | body | move | what lands on the beat |
|---|---|---|---|---|---|
| open | 2.50 | The desk folds flat | One motion. | grid rules drop from the top edge; the headline snaps into column 2 | the last word lands with the red block |
| promise | 2.25 | No latches. | Nothing to undo. | the second column lifts away and the type re-flows left | the empty column is the beat |
| proof | 3.50 | The hinge carries the weight | Two bars, one axis. | two bars slide in from opposite edges along the hinge line | the second bar locks on the downbeat |
| turn | 1.75 | Reverse it. | It opens. | the folded sheet unfolds upward from the hinge line | the sheet reaches vertical |
| end | 2.00 | OpenMotion | Fold it once. | everything settles; nothing moves for the last second | silence: no landing, on purpose |

Scene seconds are 0.25 s multiples, which is the half-beat at 120 BPM; the
checker warns when a scene drifts off the grid. Total 12.00 s. The turn starts at
8.25 s — 69% in.

The same film as a storyboard, one line per scene, which is what you read while
building:

```
open    2.50  The desk folds flat   rule line drops, headline lands on column 2
promise 2.25  No latches            column lifts away, type reflows left
proof   3.50  The hinge carries it  two bars slide along one axis, lock
turn    1.75  Reverse it            sheet unfolds upward from the hinge line
end     2.00  OpenMotion            type holds; last second still
```

If a line in the storyboard needs a second clause to explain the move, the move
is not physical enough to name. Rewrite it before writing CSS.

## Six briefs → six spines

Each is the spine plus the four beats, compressed. Steal the shape, not the
words.

**1. Product launch.** Spine: *"A full-size desk folds flat in one motion."* `hook` One motion. → `promise` No latches. → `proof` The hinge carries the weight. → `turn` Reverse it: it opens.

**2. Feature explainer.** Spine: *"Every save is a version you can go back to."* `hook` You saved over it. → `promise` The old version still exists. → `proof` The timeline holds both, side by side. → `turn` Restore is a drag, not a menu.

**3. Data story.** Spine: *"Most of the delay is one station."* `hook` The line runs on time. → `promise` Except at one stop. → `proof` The bar chart: one column, three times the others. → `turn` The station is the transfer, not the track.

**4. Event promo.** Spine: *"Thursday, 19:00, one room, forty seats."* `hook` Thursday, 19:00. → `promise` Forty seats. → `proof` The room, the door, the street. → `turn` The date is the deadline.

**5. Brand teaser.** Spine: *"A lamp made from one folded sheet."* `hook` One sheet of metal. → `promise` No parts. → `proof` The fold, close enough to see the crease. → `turn` It stands because of the crease.

**6. Tutorial intro.** Spine: *"Cut a clip in three steps."* `hook` Three steps. → `promise` No timeline, no keyframes. → `proof` Step one marks, step two cuts, step three exports. → `turn` The cut is the only decision.

## Before you write CSS

1. The spine is one sentence, and a stranger can repeat it after one viewing.
2. Every scene's word count fits its seconds by `0.5 + 0.3 × words` — headline
   plus body, not body alone.
3. The turn lands between 60% and 70% and re-uses something already on screen.
4. Every number, quote, date and name came from the brief; the ones that did not
   exist were cut, not guessed.
5. The end card holds one second with nothing moving, and reads as a still.
