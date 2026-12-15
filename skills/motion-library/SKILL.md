---
name: motion-library
description: OpenMotion's own material, vendored — 104 creative-direction cards (one per look), 287 authored motion studies with style boards and authoring notes, and 4 runnable HyperFrames templates. Load when the user has a look in mind, when Motion Mode's directions feel too abstract, or when a film should start from an official template instead of from scratch.
---

# Motion library

One card per look. The catalogue is `catalog.json`; the cards live in
`cards/<id>/`.

**Use a card when** the brief names a concrete style ("make it feel like clay",
"paper stop motion", "a countdown sale"), or when the direction picked from
Motion Mode is too loose and you want a worked-out Look/Motion table.

**Don't** read a card and copy its numbers blindly: a supplied brandkit or the
user's brand wins, and the card's palette is a starting point. Cards describe
*OpenMotion Studio* projects; in Motion Mode you are writing plain HTML/CSS, so
translate — the Look table becomes your `:root` tokens, the Motion table becomes
your per-scene beats.

## Workflow

1. Find the card: `node scripts/library.mjs list` prints every id with its one-line
   description; `node scripts/library.mjs grep "<word>"` searches the full text.
2. Read it: `node scripts/library.mjs show <id>` (or open `cards/<id>/card.md`
   directly — it is markdown, and `references/` next to it holds longer notes).
3. Write the film with Motion Mode: `plan.json` first, `motion.mjs check`,
   then the HTML composition.

## The official corpus

`corpus/openmotion/` is upstream OpenMotion itself, mirrored offline (232 MB,
15,647 files — the whole checkout minus `.git`/`node_modules`) so a film never
needs a network round trip:

| what | where | how many | what it is for |
| --- | --- | --- | --- |
| cards | `cards/<id>/card.md` | 104 | a looked-up look, as a Look/Motion/Type table |
| studies | `corpus/openmotion/library/templates/catalog/` | 287 | authored motion studies: `style.json` tokens, inferred timeline, `motion.md` notes, a style board at `source/preview.html` |
| runnable templates | `corpus/openmotion/template-library/` | 4 | playable HyperFrames films (`product-promo`, `nyt-graph`, `decision-tree`, `openmotion-welcome`) |
| design + craft | `corpus/openmotion/library/design/` | — | design systems, scenarios, craft notes |
| studio + gallery + docs | `corpus/openmotion/studio/`, `templates/`, `web/`, `docs/` | — | upstream's own product, 1,380-template gallery and documentation |
| components | `corpus/openmotion/library/components/` | — | title reveals, showcases, a registry |
| brand kits | `corpus/openmotion/library/brand-kits/` | — | brand catalogues and assets |
| examples + skills | `corpus/openmotion/examples/`, `library/skills/` | — | finished films to read, and the writing methodology behind the cards |

```bash
node scripts/library.mjs corpus                  # counts, sizes, what was skipped
node scripts/library.mjs studies <word>          # search 287 studies by name/summary
node scripts/library.mjs study <id>              # tokens + narrative stages + file paths
node scripts/library.mjs templates               # the 4 playable films
node scripts/library.mjs template <id>           # files + the HyperFrames contract
```

Heavy media (videos, large stills, fonts a study references) was left out to
keep the package installable; `skills/openmotion-vendor/scripts/fetch-openmotion.mjs`
pulls the full upstream checkout when a study needs it.

A study is **reference, not a film**: its board explains how a look is built and
its timeline is inferred from representative frames. Take the tokens and the
motion logic into `plan.json`; do not try to render the board itself.

## The cards

| id | what it is |
| --- | --- |
| `openmotion-ad-script` | OpenMotion — Write a short product video script that plays like content rather than an ad: one angle, a concrete hook, the problem, on-screen proof, a |
| `openmotion-adaptive-layout` | OpenMotion — Make a product promo where one set of selling points re-flows between desktop, tablet and phone layouts on a dark grid, after a stretched |
| `openmotion-ai-assistant-tour` | OpenMotion — Make an AI assistant feature tour: orb intro, a prompt that types a real request, a tilted answer card that streams in, and quick result  |
| `openmotion-archive-collage` | OpenMotion — Make a retro biography explainer from paper-puppet cutouts, archive photos, op-art backdrops, big condensed numbers and taped notes on bl |
| `openmotion-article-illustrations` | OpenMotion — Turn the key ideas of an article into hand-drawn line-illustration cards with a small mascot and handwritten captions |
| `openmotion-aurora-gradient` | OpenMotion — Make a SaaS hero film on a dark ground with slow, glowing aurora blobs, a short headline and a product dashboard that tilts into view |
| `openmotion-before-after` | OpenMotion — Make a before-and-after product video: show the problem, the product being used, then the visible result with a split wipe and clear labe |
| `openmotion-bilingual-captions` | OpenMotion — Add two-line bilingual captions to a talking video: the spoken line on top, its translation underneath, timed and styled as one readable  |
| `openmotion-bold-type-poster` | OpenMotion — Make a promotion poster built on one oversized word or number with the product overlapping it, plus a matching 3–6 second animated versio |
| `openmotion-brandkit` | OpenMotion — Prepare a reusable Brandkit and motion-design brief from user-supplied brand facts, assets and references |
| `openmotion-bubble-field` | OpenMotion — Make a playful brand promo on a full field of bobbing gradient bubbles that clear for heavy serif headlines, with one hero bubble that ro |
| `openmotion-caption-styling` | OpenMotion — Restyle the word-timed captions on a talking video and let the user compare a few looks, such as clean sentence captions, bold pop words  |
| `openmotion-card-carousel` | OpenMotion — Slide a row of bright benefit cards sideways like a carousel, each card one colour, one icon or object and two or three words |
| `openmotion-cards-and-text` | OpenMotion — Make a two-colour product promo that alternates bold short lines with stacks of duotone photo cards: cards fan in, gather, frame a big nu |
| `openmotion-chalk-blueprint` | OpenMotion — Sketch the product in thin chalk-white lines on a dark blue grid, then light the key parts in cyan and resolve to the logo |
| `openmotion-cinematic-logo` | OpenMotion — Reveal a logo like a film studio ident: dark set, warm light rays, drifting dust, a metallic mark drawn in light and a slow camera pull |
| `openmotion-clay-explainer` | OpenMotion — Tell a simple science or story idea with plasticine characters, soft studio light and stop-motion timing |
| `openmotion-color-pop-poster` | OpenMotion — Animate a colour-pop promo poster: two high-contrast saturated colours, a huge headline that slams in, the product in the centre and call |
| `openmotion-content-cover` | OpenMotion — Read a video or article, pull its strongest line, and lay out a set of cover options in bold and safe styles, then pick and finish one |
| `openmotion-coral-title-cards` | OpenMotion — Make an app launch video that alternates full-screen coral title cards with phone mockups of the real app |
| `openmotion-corner-frames` | OpenMotion — Make a clean tech promo where four corner brackets glide from target to target: headline, product card, key number, logo |
| `openmotion-dark-premium-poster` | OpenMotion — Animate a dark premium product poster: near-black stage, one spotlight, slow reveal of the product with a light sweep and refined condens |
| `openmotion-design-remix` | OpenMotion — Adapt one of six bundled motion compositions using its MOTION_DESIGN.md, preserving timing and movement while replacing the user's copy |
| `openmotion-design-styles` | OpenMotion — Apply a named design style to a short video: pick one of 21 style cards (Bauhaus, Swiss, Constructivism, Memphis, Pop Art, Risograph, Neo |
| `openmotion-doc-promo` | OpenMotion — Tell a short documentary-style brand story: one real person, a specific moment, honest subtitles, a cut to the product doing its job, and |
| `openmotion-echo-stack-type` | OpenMotion — Stack one word many times in solid and outline rows that echo, offset and collapse to a beat, then resolve to a calm logo end card |
| `openmotion-edit-to-script` | OpenMotion — Assemble a rough cut from the creator's takes by following their target script line by line, then play it back for review |
| `openmotion-editorial-explainer` | OpenMotion — Package a presenter video as a calm news explainer: lined-notebook agenda pages, grey-paper data charts with serif figures and one yellow |
| `openmotion-editorial-poster` | OpenMotion — Make a calm magazine-style poster with generous white space, one object, a large serif word and small grid type, then animate it as a sho |
| `openmotion-editorial-webinar` | OpenMotion — Build calm paper-textured course slides with typewriter type, staged timelines, comparisons and checklists, plus a round presenter bubble |
| `openmotion-electric-impact-type` | OpenMotion — Add electric big-number graphics to a presenter video: deep navy backdrop, giant condensed figures that glow white then red, growth bars  |
| `openmotion-felt-stop-motion` | OpenMotion — Make warm handmade felt scenes with stitched edges, cosy props and stop-motion wobble |
| `openmotion-flat-beat` | OpenMotion — Make a punchy product promo that hard-cuts full-screen solid colours on the music beat, one rounded word or simple shape per cut, ending  |
| `openmotion-flat-card-explainer` | OpenMotion — Make a SaaS explainer from flat UI cards: scattered windows show the problem, a cursor tidies them, a simple board shows the product work |
| `openmotion-flat-lay-product` | OpenMotion — Turn product shots into an overhead flat-lay animation where each item drops onto a coloured surface in rhythm, then the label and price  |
| `openmotion-folder-pop` | OpenMotion — Make a product promo where feature icons burst out of a folder and settle in a ring around the logo |
| `openmotion-footage-to-handpainted` | OpenMotion — Turn real footage into a hand-painted look: live clips open into flat, brush-edged painted versions of the same shot, framed by a bold-ca |
| `openmotion-giant-flip-type` | OpenMotion — Fill the frame edge to edge with giant caps and huge numbers that flip like a split-flap board from one statement to the next |
| `openmotion-glitch-logo-sting` | OpenMotion — Make a 2–4 second glitch logo reveal with RGB split and slice displacement built from editable CSS/SVG layers |
| `openmotion-growth-teardown` | OpenMotion — Reverse-engineer how a company grew and turn it into a sourced growth-map video |
| `openmotion-hand-drawn-explainer` | OpenMotion — Make a narrated explainer in black-and-white line-art cartoon scenes with simple characters, push-ins to the detail that matters and hand |
| `openmotion-hidden-feature-demo` | OpenMotion — Make a hidden-feature product demo: a hook asks if viewers knew this trick, a close-up shows the exact press or move, and a callout names |
| `openmotion-highlighter-notes` | OpenMotion — Add calm highlighter-note graphics to a presenter video: off-white paper cards, charcoal text and one yellow highlighter stroke on the ke |
| `openmotion-in-hand-product` | OpenMotion — Make a close-up in-hand product clip: one hand presents the item against a clean colour backdrop, it turns gently and short benefit tags  |
| `openmotion-ink-ribbon` | OpenMotion — Make a promo where one glossy ribbon sweeps through the frame and ties together outlined type, icon steps and the product name |
| `openmotion-isometric-card-flight` | OpenMotion — Fly real product screenshots as tilted isometric cards through a shallow 3D space, with bold copy on bright colour cards, settling flat o |
| `openmotion-juicy-splash-poster` | OpenMotion — Create a juicy splash product poster: liquid bursts around a drink or food pack, fruit pieces fly out, drops freeze mid-air and the flavo |
| `openmotion-light-shadow-product` | OpenMotion — Stage a product in warm directional light: window-blind and leaf shadows travel across a plinth, the cast shadow answers the light, and t |
| `openmotion-liquid-blob` | OpenMotion — Make a soft product promo where one rounded colour blob splits, stretches, floods the screen and melts into the next scene and finally th |
| `openmotion-liquid-glass-logo` | OpenMotion — Make a 4 second logo reveal where a glossy glass app icon ripples into focus, then slides aside for the wordmark |
| `openmotion-liquid-logo` | OpenMotion — Make a logo reveal where glossy liquid drops flow in, merge and settle into the logo mark |
| `openmotion-livestream-clips` | OpenMotion — Cut a recorded livestream sale into short product clips: one product per clip, a real hook first, then proof, the offer and one call to a |
| `openmotion-magnet-particles` | OpenMotion — Make a minimal brand reveal where a loose cloud of dots is pulled into a line of text, scattered into an orbit, then pulled again into th |
| `openmotion-manifesto-pop` | OpenMotion — Make a manifesto-style promo: blurred pop-art dots on warm paper, then heavy stacked words building toward the product reveal |
| `openmotion-monochrome-magazine` | OpenMotion — Package a presenter video as a black-and-white magazine spread: alternating black and warm-white pages, giant keywords that frame the spe |
| `openmotion-motion-graphic-placement` | OpenMotion — Plan where motion graphics go in a talking video: tie each graphic to a line that earns it, such as a number, a list or a quote, match th |
| `openmotion-multi-clips-to-reels` | OpenMotion — Turn a folder of short clips into one vertical reel: review every clip, skip the weak ones, order the keepers and cut them on the beat wi |
| `openmotion-multicam-edit` | OpenMotion — Sync a multi-camera recording and cut a speaker-follow draft: show whoever is talking, go wide for crosstalk and keep reaction shots shor |
| `openmotion-mystery-box-reveal` | OpenMotion — Build a playful product reveal around a choice of mystery boxes: pick one, shake, pop the lid and lift the product out with its name and  |
| `openmotion-neon-outline-type` | OpenMotion — Make a dark kinetic-type promo where outlined words glow, fill letter by letter and sit inside nested light frames |
| `openmotion-nova-intro` | OpenMotion — Make a cinematic opener on a dark nebula sky: stars spiral in and form a glowing ring, the product name resolves inside it, a mint ripple |
| `openmotion-one-bit-dither` | OpenMotion — Make a two-colour product promo where pixel-grid dither patterns assemble into shapes, product UI and headline cards |
| `openmotion-orange-unfiltered` | OpenMotion — Stamp grainy orange keywords straight onto a presenter video: heavy uppercase words typed in letter by letter around the face, with no bo |
| `openmotion-paper-collage-explainer` | OpenMotion — Make a narrated explainer or story ad from large paper-cutout collage scenes assembled on the narration beats |
| `openmotion-paper-diorama` | OpenMotion — Turn a history or process story into layered cut-paper diorama scenes with a slow camera push between paper planes |
| `openmotion-paper-map-journey` | OpenMotion — Make a paper-cut map video: a red route drawn between stops with pop-up landmarks and one fact per stop |
| `openmotion-paper-stop-motion` | OpenMotion — Explain how something works with flat cut-paper pieces, sticky notes and red marker notes, moved frame by frame |
| `openmotion-pastel-flat-2d` | OpenMotion — Make a narrated explainer in soft pastel flat 2D scenes: rounded shapes, gentle light changes, small character actions and short uppercas |
| `openmotion-pixel-art-explainer` | OpenMotion — Explain a topic as a retro pixel-art game scene with a character, a dialogue box and a facts counter |
| `openmotion-pop-style` | OpenMotion — Cut a loud pop-art promo: flat primary colour blocks, Ben-Day dots, thick black outlines, speech bubbles, starbursts and a cut every seco |
| `openmotion-premium-halo` | OpenMotion — Make a high-end product promo on deep blue: a comet draws a glowing halo around the headline, the halo tilts into a light floor, the prod |
| `openmotion-presenter-story` | OpenMotion — Adapt presenter-led videos using reusable motion design recipes for listicles, workflow demonstrations and product walkthroughs |
| `openmotion-push-in-type` | OpenMotion — Make a product promo where the camera keeps pushing forward through layers of big words until it lands on the logo |
| `openmotion-quantum-particles` | OpenMotion — Make a tech promo where thousands of fine particles drift, gather into shapes, swirl and finally form the logo mark |
| `openmotion-red-pen-archive` | OpenMotion — Add archive-paper graphics to a presenter video where one red pen circles, strikes and corrects claims with cited sources |
| `openmotion-relight-reveal` | OpenMotion — Reveal a product in a dark scene with sweeping light beams and a final full relight, with short lines of type between passes |
| `openmotion-retro-flat-scene` | OpenMotion — Make a two-tone flat illustration story on orange, with a character at a computer, big gesture close-ups and a burst reveal of the produc |
| `openmotion-retro-print-poster` | OpenMotion — Build a two-ink risograph-style poster: cream paper, halftone shapes, condensed type, slight misregistration and grain, with each ink lay |
| `openmotion-ring-mask-reveal` | OpenMotion — Make a flat geometric promo where circles, pills and bars act as masks that open, overlap and carry words between scenes |
| `openmotion-runway-rebel` | OpenMotion — Pair bold white uppercase words with thin yellow serif numerals over a presenter video, plus an occasional full-screen yellow card |
| `openmotion-sale-carousel` | OpenMotion — Turn 3 to 7 sale products into one carousel video: a title card, one card per product with its photo, the regular price struck through, t |
| `openmotion-sale-countdown` | OpenMotion — Make a short sale countdown teaser: giant digits roll down to the true number of days or hours left, then the date, the offer teaser and  |
| `openmotion-sale-promo` | OpenMotion — Turn one sale offer into a punchy 10 or 15 second promo video: the occasion, the discount, the old price struck through as the new price  |
| `openmotion-shortlist-shorts` | OpenMotion — Cut one long podcast, interview, course or livestream into stand-alone vertical shorts by building a scored shortlist first, then finishi |
| `openmotion-shot-breakdown` | OpenMotion — Break a reference video into a shot-by-shot board: one card per shot with a frame grab, timecode, shot size, lens, movement, why it cuts  |
| `openmotion-shutter-bands` | OpenMotion — Make a bold typographic promo where horizontal colour bands slide across like a shutter to switch between scenes of big condensed words |
| `openmotion-smooth-wipes` | OpenMotion — Make a punchy product promo where flat colour panels with rounded corners wipe across the frame between big type beats |
| `openmotion-spec-sheet` | OpenMotion — Add a spec-table overlay to a presenter review: black dot-matrix table, condensed type and a red row for the spec being discussed, with v |
| `openmotion-splash-float-product` | OpenMotion — Burst a product into a splash with its ingredients — fruit slices, ice, leaves, droplets — that fly out and then hang weightless in layer |
| `openmotion-split-slot-type` | OpenMotion — Cut words into slices that slide apart and reassemble, and spin a slot-machine column to swap one benefit word at a time |
| `openmotion-step-by-step-tutorial` | OpenMotion — Turn one product into a short how-to: one close-up per step, a big step number, a short caption and a progress bar |
| `openmotion-sticker-bounce` | OpenMotion — Make a playful promo where benefits arrive as die-cut stickers with white borders and offset shadows that bounce, stack and wobble |
| `openmotion-sticker-peel` | OpenMotion — Peel each scene off like a sticker to reveal the next: a corner curls, the paper back shows, and the next frame sits underneath |
| `openmotion-storyboard-to-motion` | OpenMotion — Turn an approved static storyboard into a multi-shot motion piece where every shot is its own editable composition that settles exactly o |
| `openmotion-storybook-myth` | OpenMotion — Tell a fable, myth or legend as painted picture-book scenes with a parchment text page and drifting light |
| `openmotion-surreal-3d-poster` | OpenMotion — Build a surreal 3D product poster: the product stands in a soft sculptural world of tubes, arches or floating forms in one muted palette, |
| `openmotion-talking-head-recreation` | OpenMotion — Re-edit the creator's own talking-head footage with the cutting rhythm and packaging of a reference video they like: punch-ins, caption s |
| `openmotion-time-freeze` | OpenMotion — Freeze one dramatic moment while the camera keeps moving: splash drops, leaves and people hang in the air, the frame dollies around them, |
| `openmotion-translucent-glass` | OpenMotion — Make a soft product promo on layered translucent gradient ribbons: a frosted glass card, short lines that swap one at a time and a thin l |
| `openmotion-velocity-lines` | OpenMotion — Make a fast promo where blue speed streaks, motion-blurred words and pulsing rings sell performance |
| `openmotion-website-launch` | OpenMotion — Make a 15–30 second launch film from a product website, using its real logo, colours, copy and screenshots in one motion style (kinetic t |
| `openmotion-whiteboard-doodle` | OpenMotion — Make a narrated whiteboard-doodle explainer: simple line drawings drawn in sync with the voice and a camera that pans along one long boar |
| `openmotion-whiteboard-marker` | OpenMotion — Add hand-written whiteboard graphics to a presenter video: marker keywords in blue and coral, arrows that link ideas as they are said |
| `openmotion-wireframe-style` | OpenMotion — Package a presenter video with letter-by-letter wide red keywords, small script lead-ins and quick cuts to hollow line-drawn wireframes o |

Card assets (mp4 comparisons, vendored three.js bundles, anything over 1 MB) are
not shipped in the package; `node scripts/fetch-openmotion.mjs` pulls the full
upstream checkout when a card needs them.
