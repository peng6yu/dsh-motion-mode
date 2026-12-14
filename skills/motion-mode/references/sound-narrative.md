# Sound and narration: the film is silent until someone adds a track

The bundled renderer writes a **silent MP4**. It calls `seek(t)` once per frame,
captures the canvas, and pipes the sequence to ffmpeg; it opens no audio stream
and muxes nothing. Audio is a separate handoff: a person, an editor, or one
ffmpeg command, after the picture is locked. The film has to read with the sound
off — sound is added to a film that already works, never to one that needs it.

## Three jobs

| job | carries | decided when |
|---|---|---|
| music | pace, section, continuity | before the cut, if its beat is the timing grid |
| sound design | weight, material, cause and effect | after picture lock, per move |
| narration | the one sentence the picture cannot say | after picture lock, written to the cut |
| silence | attention | whenever the film earns it |

Choose the job before the sound. "Cinematic", "premium" and a BPM number describe
a texture; they cannot tell you whether a bar belongs there.

## Six questions a sound brief answers

| decision | question |
|---|---|
| narrative job | Does this sound change what the viewer understands, expects, feels or notices? Or is it filling a hole? |
| material | Which sounds exist or can be made? Source, licence, length, tail. |
| section relation | Continue, contrast, turn or hold? Does the music develop, and which relation develops? |
| action feedback | Which changes deserve emphasis, at which perceived moment? Which actions stay quiet? |
| foreground and space | Who is heard when two things happen at once? What room is left for reading, voice, detail, result? |
| verification | Which range do you watch and listen to, and what tells you the sound is now stealing the scene? |

An unanswered question is a decoration. Answer the six in a few lines.

## Music as a timing grid

Music's most useful property in a 6–60 s film is that it makes time countable.

| BPM | beat | half-beat | 4/4 bar |
|---|---|---|---|
| 90 | 0.667 s | 0.333 s | 2.67 s |
| 100 | 0.600 s | 0.300 s | 2.40 s |
| 120 | 0.500 s | 0.250 s | 2.00 s |
| 140 | 0.429 s | 0.214 s | 1.71 s |

- The plan's `beat` field is this number. Scene seconds sit on half-beats: at
  120 BPM that is 0.25 s multiples, so 1.75 s, 2.25 s, 3.5 s. `motion.mjs check`
  warns when a scene misses a slot by more than 0.12 of one.
- 12 s at 120 BPM is 24 beats, 6 bars: the whole film's structural budget.
- One landing per beat, at most. A cut, a stressed word, a shape locking: pick
  one. The others cross the grid.
- The last word of a headline lands on a downbeat. The rest of the line may run
  across bars.
- Do not quantize everything. A scene that spans 1.75 bars is fine. A film where
  every element hits is a metronome.

When music will own the time, get one real track first. Confirm its phrase
length and its loudest accent, then time the film to that accent — not to a BPM
number, and not to a click track carved out of one. If the picture is locked,
keep it and cut the music to it.

## The film's own sound design vs a music bed

| dimension | sound design | music bed |
|---|---|---|
| what it is | the film's own events, authored per move | one continuous track under the film |
| granularity | a hit per physical move | a phrase per section |
| timing source | the move it illustrates | its own grid |
| rescues a weak cut? | no | no |
| what it cannot do | hold 20 s of pace | make one moment land |

A music bed tolerates arbitrary cuts. Sound design does not: put a hit on every
cut and the hits stop meaning anything — the viewer hears a rhythm, not a
decision. Sound the two or three moves that change the idea; leave the rest
quiet. Do not split music from sound design for a tidy stem list: if one sound is
doing both jobs, it is one sound.

## Narration

Count narration in one-second bars. At 150 wpm that is 2.5 words per second, so
a bar carries **2.2–2.6 words**; the bottom of the range leaves room to breathe.

| film | spoken words, if the whole film were narrated |
|---|---|
| 6 s | 13–16 |
| 12 s | 26–31 |
| 20 s | 44–52 |
| 30 s | 66–78 |
| 60 s | 132–156 |

Rules:

- Write to the cut, not to the picture. "Here you can see" narrates an image the
  viewer already has. Present tense, no "we".
- Say a number once. If it is on screen, do not also say it. One sentence per
  scene; if it needs two, the scene is two scenes.
- Never read the headline aloud. The viewer reads faster than you speak, and
  doubling the line slows both down.
- Most of these films are not narrated end to end. Leave the proof and the turn
  silent; let the picture carry them.

## Handing off audio: the shot list

An audio handoff is not a track but a list precise enough to place sound without
asking you a question: BPM, first downbeat offset, bar length, and this table.

| in | out | scene | what happens on screen | sound idea | priority |
|---|---|---|---|---|---|
| 0.000 | 2.500 | open | rules drop, headline lands | one low thud on the drop; room tone under | must |
| 2.500 | 4.750 | promise | column lifts away, type reflows | paper slide, 0.2 s, panned left | should |
| 4.750 | 8.250 | proof | two bars lock along the hinge | two metal clicks, second louder | must |
| 8.250 | 10.000 | turn | sheet unfolds upward | one rising creak; drop the bed here | must |
| 10.000 | 12.000 | end | type holds, nothing moves | bed returns for one bar, silence at 11.5 | nice |

Hand over `plan.json` with it. The scene seconds are the timing contract: if the
editor moves a cut, the table is stale and the film is a new film.

One command muxes a finished track onto the silent master, once someone has one:

```bash
ffmpeg -i out/film.mp4 -i track.wav -c:v copy -c:a aac -shortest out/film_audio.mp4
```

`-c:v copy` keeps every frame, and `-shortest` ends the file on the shorter
stream — check the track's length before you run it. Ask for a 48 kHz stereo WAV
or the original track file, not a re-encode of one.

## A silent film must still read

Watch it once with the sound off, at thumbnail size. If you cannot say what the
film claimed, audio is carrying the story and the picture is not done.

| audio may carry | audio may not carry |
|---|---|
| mood, pace, continuity | the claim |
| the weight of a move | the number or the date |
| the identity of a material | the turn |
| where the viewer's attention is | the call to action |

- Every number that matters is on screen, in a size that survives a phone.
- If narration exists, caption it — and still make the film read without the
  captions.
- The turn must be visible: a viewer with the sound off sees the hinge open.
- Leave the first 0.5 s and the last 1 s free of a sound that competes with
  reading.

With a track, check the changed range with the sound on and off, and say which
observation came from the image and which from the audio. A note that only holds
with sound on is a sound note, not a picture fix.

## When there is no track

Silence is a decision. State it in the handoff — "silent, no track" — rather than
leaving the user to discover it. If ambience is wanted, name it and say why.

Do not fake a texture the material cannot support: synthetic room tone on a
product that was never in a room, a three-note logo sting on a film whose
argument is quiet. For a quiet film, one sustained texture and two real contact
sounds beat a drum and a riser.

Adapted from OpenMotion's director notes (MIT).
