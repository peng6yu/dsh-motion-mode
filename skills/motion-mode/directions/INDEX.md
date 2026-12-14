# Direction catalogue

23 style cards and 96 recipes. Read a card on demand:
`directions/<tier>/<id>.md`. Machine view: `node scripts/motion.mjs list`.

Pick **one** direction per film and state it in a sentence. A style card is a contract (palette, type,
five rules, motion); a recipe is creative direction with its own Avoid and Review lines. A user's brand
kit always overrides a card's colours and faces.

## Style cards (23)

A card's palette, type and rules are binding for the film; its `motion` lines are the moves to build from.

| id | name | render | idea |
| --- | --- | --- | --- |
| `bauhaus` | Bauhaus · 包豪斯 | css | Circle, square, triangle and three primaries: beauty as a rule you can teach. |
| `swiss` | Swiss Style · 瑞士国际主义 | css | One grid, one sans serif, one red: layout as a problem you can calculate. |
| `constructivism` | Constructivism · 构成主义 | css | Turn the axis 30 degrees and the page starts charging forward. |
| `memphis` | Memphis · 孟菲斯 | css | One colour per block, a black outline, a little tilt: ordinary things made fun. |
| `pop-art` | Pop Art · 波普艺术 | css | Dots instead of gradients, thick ink around every colour: everyday objects on the gallery wall. |
| `risograph` | Risograph · 孔版印刷 | css | Two to four spot inks on breathing paper; the slight misregistration is the machine's accent. |
| `neo-brutalism` | Neo-Brutalism · 新粗野主义 | css | Black borders everywhere and a shadow that is a solid black offset: pressing means sliding onto the shadow. |
| `art-deco` | Art Deco · 装饰艺术 | css | Draw a central axis first; steps, sunbursts and triple lines grow out of it in mirrored pairs; gold is only for lines. |
| `liquid-glass` | Liquid Glass · 液态玻璃 | canvas | Glass does not glow; it bends what is behind it, and only at the edge. |
| `mid-century-modern` | Mid-Century Modern · 中世纪现代 | css | Scissors instead of rulers: every piece is a cut paper sheet you could pick up, and its shadow is its height. |
| `diorama` | Diorama · 微缩景观 | webgl | Cut the world into a base, build it piece by piece, then tilt-shift it small. |
| `low-poly` | Low Poly · 低多边形 | canvas | One face, one colour: turn the light and whole faces jump between three shades. |
| `ascii-art` | ASCII Art · 字符画 | canvas | No pixels, only characters: brightness becomes glyph density, and noise resolves into the real label. |
| `generative-art` | Generative Art · 生成艺术 | canvas | Grow everything from one point with a seeded rule; change the seed, keep the family. |
| `point-cloud` | Point Cloud · 点云 | webgl | Hundreds of thousands of points scan in, align and form surfaces: the look of a 3D capture. |
| `liquid-chrome` | Liquid Chrome · 液态金属 | webgl | A mirror surface that melts between letters and forms; the reflection is the colour. |
| `ink-wash` | Ink Wash · 水墨 | canvas | Ink density is hierarchy, empty paper is composition, one vermilion seal says yes. |
| `plush` | Plush · 毛绒 | webgl | Soft silhouettes, dark roots and light tips, and fur that follows the body a moment late. |
| `art-nouveau` | Art Nouveau · 新艺术运动 | canvas | No straight lines: a thick root bends gently, crosses one inflection, and curls ever tighter to a thin tip. |
| `marker` | Marker Illustration · 马克笔手绘 | canvas | Transparent marker strokes: overlaps get darker, paper white is reserved, a dab of white adds the highlight. |
| `new-wave` | New Wave Typography · 新浪潮 | canvas | Break the Swiss grid on purpose: overprint sheets, step letters, stretch tracking and shift blocks. |
| `bento-grid` | Bento Grid · 便当盒布局 | css | One idea per card; size is hierarchy; one gap, one radius. |
| `masonry` | Masonry · 瀑布流布局 | css | Equal widths, natural heights, and each new card drops into the shortest column. |

Render tier decides honesty, not ambition: `css` builds directly, `canvas` adds one Canvas 2D layer,
`webgl` can only be approximated — say so before building.

## Recipes (96)

Each fixes a material, a palette and a small set of moves. Read the card's **Motion** and **Avoid**
before composing; its **Review** lines are the checks to run on rendered frames.

| id | name | what it gives you |
| --- | --- | --- |
| `ad-script` | Ad Script | Write a short product video script that plays like content rather than an ad: one angle, a concrete hook, the problem, on-screen proof, a payoff and o |
| `adaptive-layout` | Adaptive Layout | Make a product promo where one set of selling points re-flows between desktop, tablet and phone layouts on a dark grid, after a stretched-type opener. |
| `ai-assistant-tour` | Ai Assistant Tour | Make an AI assistant feature tour: orb intro, a prompt that types a real request, a tilted answer card that streams in, and quick result actions. Use  |
| `archive-collage` | Archive Collage | Make a retro biography explainer from paper-puppet cutouts, archive photos, op-art backdrops, big condensed numbers and taped notes on blueprint paper |
| `article-illustrations` | Article Illustrations | Turn the key ideas of an article into hand-drawn line-illustration cards with a small mascot and handwritten captions. Use for blog posts, newsletters |
| `aurora-gradient` | Aurora Gradient | Make a SaaS hero film on a dark ground with slow, glowing aurora blobs, a short headline and a product dashboard that tilts into view. Use for app and |
| `before-after` | Before After | Make a before-and-after product video: show the problem, the product being used, then the visible result with a split wipe and clear labels. Use for c |
| `bilingual-captions` | Bilingual Captions | Add two-line bilingual captions to a talking video: the spoken line on top, its translation underneath, timed and styled as one readable pair. Use for |
| `bold-type-poster` | Bold Type Poster | Make a promotion poster built on one oversized word or number with the product overlapping it, plus a matching 3–6 second animated version. Use for la |
| `bubble-field` | Bubble Field | Make a playful brand promo on a full field of bobbing gradient bubbles that clear for heavy serif headlines, with one hero bubble that rolls across th |
| `caption-styling` | Caption Styling | Restyle the word-timed captions on a talking video and let the user compare a few looks, such as clean sentence captions, bold pop words or a marker b |
| `card-carousel` | Card Carousel | Slide a row of bright benefit cards sideways like a carousel, each card one colour, one icon or object and two or three words. Use for product promos  |
| `cards-and-text` | Cards And Text | Make a two-colour product promo that alternates bold short lines with stacks of duotone photo cards: cards fan in, gather, frame a big number, then li |
| `chalk-blueprint` | Chalk Blueprint | Sketch the product in thin chalk-white lines on a dark blue grid, then light the key parts in cyan and resolve to the logo. Use for developer tools, A |
| `cinematic-logo` | Cinematic Logo | Reveal a logo like a film studio ident: dark set, warm light rays, drifting dust, a metallic mark drawn in light and a slow camera pull. Use for chann |
| `clay-explainer` | Clay Explainer | Tell a simple science or story idea with plasticine characters, soft studio light and stop-motion timing. Use for kids' lessons, science basics and fr |
| `color-pop-poster` | Color Pop Poster | Animate a colour-pop promo poster: two high-contrast saturated colours, a huge headline that slams in, the product in the centre and callout arrows. U |
| `content-cover` | Content Cover | Read a video or article, pull its strongest line, and lay out a set of cover options in bold and safe styles, then pick and finish one. Use for video  |
| `coral-title-cards` | Coral Title Cards | Make an app launch video that alternates full-screen coral title cards with phone mockups of the real app. Use for mobile app launches and app store v |
| `corner-frames` | Corner Frames | Make a clean tech promo where four corner brackets glide from target to target: headline, product card, key number, logo. Use for developer tools, ana |
| `dark-premium-poster` | Dark Premium Poster | Animate a dark premium product poster: near-black stage, one spotlight, slow reveal of the product with a light sweep and refined condensed type. Use  |
| `doc-promo` | Doc Promo | Tell a short documentary-style brand story: one real person, a specific moment, honest subtitles, a cut to the product doing its job, and a quiet end  |
| `echo-stack-type` | Echo Stack Type | Stack one word many times in solid and outline rows that echo, offset and collapse to a beat, then resolve to a calm logo end card. Use for punchy pro |
| `edit-to-script` | Edit To Script | Assemble a rough cut from the creator's takes by following their target script line by line, then play it back for review. Use when someone has a scri |
| `editorial-explainer` | Editorial Explainer | Package a presenter video as a calm news explainer: lined-notebook agenda pages, grey-paper data charts with serif figures and one yellow accent. Use  |
| `editorial-poster` | Editorial Poster | Make a calm magazine-style poster with generous white space, one object, a large serif word and small grid type, then animate it as a short series. Us |
| `editorial-webinar` | Editorial Webinar | Build calm paper-textured course slides with typewriter type, staged timelines, comparisons and checklists, plus a round presenter bubble. Use for les |
| `electric-impact-type` | Electric Impact Type | Add electric big-number graphics to a presenter video: deep navy backdrop, giant condensed figures that glow white then red, growth bars and one punch |
| `felt-stop-motion` | Felt Stop Motion | Make warm handmade felt scenes with stitched edges, cosy props and stop-motion wobble. Use for gentle brand spots, seasonal greetings and small produc |
| `flat-beat` | Flat Beat | Make a punchy product promo that hard-cuts full-screen solid colours on the music beat, one rounded word or simple shape per cut, ending on a big word |
| `flat-card-explainer` | Flat Card Explainer | Make a SaaS explainer from flat UI cards: scattered windows show the problem, a cursor tidies them, a simple board shows the product working. Use for  |
| `flat-lay-product` | Flat Lay Product | Turn product shots into an overhead flat-lay animation where each item drops onto a coloured surface in rhythm, then the label and price settle. Use f |
| `folder-pop` | Folder Pop | Make a product promo where feature icons burst out of a folder and settle in a ring around the logo. Use for SaaS and all-in-one app launches with 4–8 |
| `footage-to-handpainted` | Footage To Handpainted | Turn real footage into a hand-painted look: live clips open into flat, brush-edged painted versions of the same shot, framed by a bold-caps and italic |
| `giant-flip-type` | Giant Flip Type | Fill the frame edge to edge with giant caps and huge numbers that flip like a split-flap board from one statement to the next. Use for bold product pr |
| `glitch-logo-sting` | Glitch Logo Sting | Make a 2–4 second glitch logo reveal with RGB split and slice displacement built from editable CSS/SVG layers. Use for openings and end cards of tech, |
| `hand-drawn-explainer` | Hand Drawn Explainer | Make a narrated explainer in black-and-white line-art cartoon scenes with simple characters, push-ins to the detail that matters and handwritten notes |
| `hidden-feature-demo` | Hidden Feature Demo | Make a hidden-feature product demo: a hook asks if viewers knew this trick, a close-up shows the exact press or move, and a callout names the result.  |
| `highlighter-notes` | Highlighter Notes | Add calm highlighter-note graphics to a presenter video: off-white paper cards, charcoal text and one yellow highlighter stroke on the key line. Use f |
| `in-hand-product` | In Hand Product | Make a close-up in-hand product clip: one hand presents the item against a clean colour backdrop, it turns gently and short benefit tags pop beside it |
| `ink-ribbon` | Ink Ribbon | Make a promo where one glossy ribbon sweeps through the frame and ties together outlined type, icon steps and the product name. Use for fintech, payme |
| `isometric-card-flight` | Isometric Card Flight | Fly real product screenshots as tilted isometric cards through a shallow 3D space, with bold copy on bright colour cards, settling flat on the key scr |
| `juicy-splash-poster` | Juicy Splash Poster | Create a juicy splash product poster: liquid bursts around a drink or food pack, fruit pieces fly out, drops freeze mid-air and the flavour name lands |
| `light-shadow-product` | Light Shadow Product | Stage a product in warm directional light: window-blind and leaf shadows travel across a plinth, the cast shadow answers the light, and the camera slo |
| `liquid-blob` | Liquid Blob | Make a soft product promo where one rounded colour blob splits, stretches, floods the screen and melts into the next scene and finally the app icon. U |
| `liquid-glass-logo` | Liquid Glass Logo | Make a 4 second logo reveal where a glossy glass app icon ripples into focus, then slides aside for the wordmark. Use for app openers, end cards and l |
| `liquid-logo` | Liquid Logo | Make a logo reveal where glossy liquid drops flow in, merge and settle into the logo mark. Use for drinks, beauty, wellness and any brand with a fluid |
| `livestream-clips` | Livestream Clips | Cut a recorded livestream sale into short product clips: one product per clip, a real hook first, then proof, the offer and one call to action. Use fo |
| `magnet-particles` | Magnet Particles | Make a minimal brand reveal where a loose cloud of dots is pulled into a line of text, scattered into an orbit, then pulled again into the logo. Use f |
| `manifesto-pop` | Manifesto Pop | Make a manifesto-style promo: blurred pop-art dots on warm paper, then heavy stacked words building toward the product reveal. Use for brand launches  |
| `monochrome-magazine` | Monochrome Magazine | Package a presenter video as a black-and-white magazine spread: alternating black and warm-white pages, giant keywords that frame the speaker, thin pa |
| `motion-graphic-placement` | Motion Graphic Placement | Plan where motion graphics go in a talking video: tie each graphic to a line that earns it, such as a number, a list or a quote, match the graphic typ |
| `multi-clips-to-reels` | Multi Clips To Reels | Turn a folder of short clips into one vertical reel: review every clip, skip the weak ones, order the keepers and cut them on the beat with a short ti |
| `multicam-edit` | Multicam Edit | Sync a multi-camera recording and cut a speaker-follow draft: show whoever is talking, go wide for crosstalk and keep reaction shots short. Use for po |
| `mystery-box-reveal` | Mystery Box Reveal | Build a playful product reveal around a choice of mystery boxes: pick one, shake, pop the lid and lift the product out with its name and price. Use fo |
| `neon-outline-type` | Neon Outline Type | Make a dark kinetic-type promo where outlined words glow, fill letter by letter and sit inside nested light frames. Use for hardware, gaming, audio an |
| `nova-intro` | Nova Intro | Make a cinematic opener on a dark nebula sky: stars spiral in and form a glowing ring, the product name resolves inside it, a mint ripple carries the  |
| `one-bit-dither` | One Bit Dither | Make a two-colour product promo where pixel-grid dither patterns assemble into shapes, product UI and headline cards. Use for developer tools, infrast |
| `orange-unfiltered` | Orange Unfiltered | Stamp grainy orange keywords straight onto a presenter video: heavy uppercase words typed in letter by letter around the face, with no boxes or panels |
| `paper-collage-explainer` | Paper Collage Explainer | Make a narrated explainer or story ad from large paper-cutout collage scenes assembled on the narration beats. Use for video essays and explainers wit |
| `paper-diorama` | Paper Diorama | Turn a history or process story into layered cut-paper diorama scenes with a slow camera push between paper planes. Use for history lessons, how-it-wa |
| `paper-map-journey` | Paper Map Journey | Make a paper-cut map video: a red route drawn between stops with pop-up landmarks and one fact per stop. Use for travel itineraries, destination intro |
| `paper-stop-motion` | Paper Stop Motion | Explain how something works with flat cut-paper pieces, sticky notes and red marker notes, moved frame by frame. Use for science, engineering and how- |
| `pastel-flat-2d` | Pastel Flat 2D | Make a narrated explainer in soft pastel flat 2D scenes: rounded shapes, gentle light changes, small character actions and short uppercase caption chi |
| `pixel-art-explainer` | Pixel Art Explainer | Explain a topic as a retro pixel-art game scene with a character, a dialogue box and a facts counter. Use for gaming, retro and science topics aimed a |
| `pop-style` | Pop Style | Cut a loud pop-art promo: flat primary colour blocks, Ben-Day dots, thick black outlines, speech bubbles, starbursts and a cut every second. Use for a |
| `premium-halo` | Premium Halo | Make a high-end product promo on deep blue: a comet draws a glowing halo around the headline, the halo tilts into a light floor, the product rises int |
| `push-in-type` | Push In Type | Make a product promo where the camera keeps pushing forward through layers of big words until it lands on the logo. Use for app and SaaS launch teaser |
| `quantum-particles` | Quantum Particles | Make a tech promo where thousands of fine particles drift, gather into shapes, swirl and finally form the logo mark. Use for AI, data, cloud and devel |
| `red-pen-archive` | Red Pen Archive | Add archive-paper graphics to a presenter video where one red pen circles, strikes and corrects claims with cited sources. Use for history, investigat |
| `relight-reveal` | Relight Reveal | Reveal a product in a dark scene with sweeping light beams and a final full relight, with short lines of type between passes. Use for premium hardware |
| `retro-flat-scene` | Retro Flat Scene | Make a two-tone flat illustration story on orange, with a character at a computer, big gesture close-ups and a burst reveal of the product. Use for AI |
| `retro-print-poster` | Retro Print Poster | Build a two-ink risograph-style poster: cream paper, halftone shapes, condensed type, slight misregistration and grain, with each ink layer stamping i |
| `ring-mask-reveal` | Ring Mask Reveal | Make a flat geometric promo where circles, pills and bars act as masks that open, overlap and carry words between scenes. Use for modular or design-le |
| `runway-rebel` | Runway Rebel | Pair bold white uppercase words with thin yellow serif numerals over a presenter video, plus an occasional full-screen yellow card. Use for creator ad |
| `shortlist-shorts` | Shortlist Shorts | Cut one long podcast, interview, course or livestream into stand-alone vertical shorts by building a scored shortlist first, then finishing one short  |
| `shot-breakdown` | Shot Breakdown | Break a reference video into a shot-by-shot board: one card per shot with a frame grab, timecode, shot size, lens, movement, why it cuts there and wha |
| `shutter-bands` | Shutter Bands | Make a bold typographic promo where horizontal colour bands slide across like a shutter to switch between scenes of big condensed words. Use for brand |
| `smooth-wipes` | Smooth Wipes | Make a punchy product promo where flat colour panels with rounded corners wipe across the frame between big type beats. Use for app launches, offers a |
| `spec-sheet` | Spec Sheet | Add a spec-table overlay to a presenter review: black dot-matrix table, condensed type and a red row for the spec being discussed, with values appeari |
| `splash-float-product` | Splash Float Product | Burst a product into a splash with its ingredients — fruit slices, ice, leaves, droplets — that fly out and then hang weightless in layered depth arou |
| `split-slot-type` | Split Slot Type | Cut words into slices that slide apart and reassemble, and spin a slot-machine column to swap one benefit word at a time. Use for product promos that  |
| `step-by-step-tutorial` | Step By Step Tutorial | Turn one product into a short how-to: one close-up per step, a big step number, a short caption and a progress bar. Use for accessories, kitchen tools |
| `sticker-bounce` | Sticker Bounce | Make a playful promo where benefits arrive as die-cut stickers with white borders and offset shadows that bounce, stack and wobble. Use for creator to |
| `sticker-peel` | Sticker Peel | Peel each scene off like a sticker to reveal the next: a corner curls, the paper back shows, and the next frame sits underneath. Use for drops, announ |
| `storyboard-to-motion` | Storyboard To Motion | Turn an approved static storyboard into a multi-shot motion piece where every shot is its own editable composition that settles exactly on its storybo |
| `storybook-myth` | Storybook Myth | Tell a fable, myth or legend as painted picture-book scenes with a parchment text page and drifting light. Use for folk tales, bedtime stories and myt |
| `surreal-3d-poster` | Surreal 3D Poster | Build a surreal 3D product poster: the product stands in a soft sculptural world of tubes, arches or floating forms in one muted palette, with oversiz |
| `talking-head-recreation` | Talking Head Recreation | Re-edit the creator's own talking-head footage with the cutting rhythm and packaging of a reference video they like: punch-ins, caption style, text ca |
| `time-freeze` | Time Freeze | Freeze one dramatic moment while the camera keeps moving: splash drops, leaves and people hang in the air, the frame dollies around them, then time re |
| `translucent-glass` | Translucent Glass | Make a soft product promo on layered translucent gradient ribbons: a frosted glass card, short lines that swap one at a time and a thin line icon that |
| `velocity-lines` | Velocity Lines | Make a fast promo where blue speed streaks, motion-blurred words and pulsing rings sell performance. Use for fitness, sports, delivery and any product |
| `whiteboard-doodle` | Whiteboard Doodle | Make a narrated whiteboard-doodle explainer: simple line drawings drawn in sync with the voice and a camera that pans along one long board. Use for le |
| `whiteboard-marker` | Whiteboard Marker | Add hand-written whiteboard graphics to a presenter video: marker keywords in blue and coral, arrows that link ideas as they are said. Use for concept |
| `wireframe-style` | Wireframe Style | Package a presenter video with letter-by-letter wide red keywords, small script lead-ins and quick cuts to hollow line-drawn wireframes of the objects |

## Workflow recipes (1)

These shape the film rather than its surface: script, shot plan, caption timing, edit structure. Use one
before composing when the brief is still prose.

| id | name | what it gives you |
| --- | --- | --- |
| `website-launch` | Website Launch | Make a 15–30 second launch film from a product website, using its real logo, colours, copy and screenshots in one motion style (kinetic type, isometri |
