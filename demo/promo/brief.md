# brief.md — Garden Skills · 60 s promo

<role>
You are a motion designer and creative programmer making a release film for a
collection of agent skills. Swiss editorial grammar, one typeface family, one
signal colour, everything on a grid, nothing bounces.
</role>

<inputs>
Topic: Garden Skills — six production-ready agent skills for Claude Code,
Cursor, Codex and other SKILL.md-compatible agents.
Takeaway: "Six skills. One garden." A single collection, one command, any agent.
Spec: 60 s (exact) · landscape 1920×1080 · 30 fps · H.264 MP4 + editable source.
Audience / platform: developers and agent-tool users; GitHub README, X, YouTube.
Content basis: the repository README, each skill's README and SKILL.md. No
invented features, numbers or testimonials. All visuals are code-generated.
Brand: paper #F3F1EA, ink #14150F, signal green #0E7A4A, tint #DCE7D8.
Type: Instrument Sans (display/UI), JetBrains Mono (labels), Fraunces (the
article specimen only). Simplified Chinese falls back per glyph to Noto Sans SC
(display/body) and Noto Serif SC (article specimen); both are OFL subsets built
from the film's own character set. Self-hosted files in fonts/.
Language: Simplified Chinese on-screen copy. Brand wordmark, skill ids,
commands and URLs stay Latin.
BGM: AI-synthesized (tier-1 score.mjs).
SFX: AI-synthesized, same session and timeline.
Narration: none.
</inputs>

<confirmations>
Requirements: the user asked for "a promo video of about one minute for the
project" in a single instruction. Topic and duration came from that request.
Unspecified items were set to defaults so the piece could be cut and reviewed:
landscape 1920×1080, 30 fps, AI-synthesized music and SFX, no narration.
These are recorded here rather than presented as user decisions.
Style frames: not separately confirmed. Three directions were considered
(terminal-ascii, dark-keynote, swiss-editorial + botanical); the chosen
direction is documented below so it can be swapped after review.
Final preview and export: preview workspace and MP4 delivered together, because
the request was for a finished video. Export quality is the confirmed spec.
Duration conflicts: none (fixed 60.000 s, 1800 frames).
</confirmations>

<direction>
Reel Read:
  format: B product promo + D kinetic typography (formats.md)
  benchmark: Swiss editorial title sequences (Pentagram / Experimental Jetset
    timing, not their layouts) · the additive, garden-like synth writing of
    Kaitlyn Aurelia Smith (texture and patience, not melody) · the "one
    continuous camera move through a system" grammar of museum wayfinding.
    Learn: grid discipline, hard cuts on the beat, a single accent colour,
    additive arrangement. Do not learn: specific posters, logos, melodies.
  structure: three candidates — (1) a seed that grows into a vine connecting
    six specimens, one continuous camera pan; (2) a six-card deck dealt one per
    bar; (3) a single UI that morphs through all six outputs. Chosen: (1),
    because the collection is literally a garden and the pan gives spatial
    continuity that a deck cannot. (3) would hide the breadth of the set.
  style: swiss-editorial (grid, one grotesque, one signal colour), adapted:
    the paper is warm (#F3F1EA), the signal colour is garden green rather than
    red, and the grid is grown from a seed at the bottom-left instead of being
    printed from frame one. Botanical line work is the only "illustration".
  signals: visible module grid grown from a seed; one signal-coloured element
    per panel; extreme size contrast (136 px display vs 10 px technical notes);
    left-aligned ragged-right columns. Avoided the cliché: no white
    Helvetica-on-red poster, no always-visible grid at full strength, no
    baseline-rise on every line, no centred logo ending.
  hook: at 0.34 s a single green seed lands on the ground line at the left
    margin; the 12-column grid grows upward out of it.
  signature: 55 s — a six-petal flower opens at the end of the vine, one petal
    per skill; it is the only soft, organic form in the film.
  visual-language: paper, ink, one green; hairline rules; mono technical notes;
    white "specimen" plates with live miniatures; a green vine that grows one
    panel per section.
  palette: bg #F3F1EA · ink #14150F · signal #0E7A4A · tint #DCE7D8 · white #FFFFFF
  type: display Instrument Sans 700 / Noto Sans SC 700 at 0 tracking (CJK has
    no negative tracking); labels JetBrains Mono 400/600 with Noto Sans SC
    fallback, +10–16% tracking; article Fraunces 600 / Noto Serif SC 600.
  motion: snap and glide only; springs damped ≥ 0.72 for UI plates; nothing
    overshoots. Camera: one continuous 1920 px pan per section, landing exactly
    on the section start; no zoom. Elements reveal by vertical mask wipe.
  texture: flat colour; no gradients, no glow, no grain.
  sound: benchmark: Kaitlyn Aurelia Smith's additive synth gardens + a Swiss
    title sequence's click grid. Role: support, never lead. Groove: 120 BPM
    4/4, no four-on-the-floor, half-time soft kick per station, shaker leaves
    on eighths, rim ticks. Harmony: D dorian pedal, quartal voicings, no
    functional progression. Palette: kalimba motif (root–fifth–ninth, one step
    up per skill), marimba answers, sub bass, low pad, room tone. Arc: additive
    (one layer per skill), breath before 44 s and 50 s, strip-back outro.
    Motif: three kalimba notes per station, rising through the dorian scale.
  forbidden: dark background + centred type + purple/blue gradient; every
    element fading in together; HUD corner labels; constant camera drift;
    four-on-the-floor kick; impact + crash on every cut; Am–F–C–G; a chime on
    the logo; stock "AI glow"; fake product screenshots.
</direction>

<structure>
Beat grid: 120 BPM, 4/4, 30 bars = 60 s. Bar = 2 s. Big changes land on bars;
the six skill entries land on bars 4, 7, 10, 13, 16, 19.

| bar | time | section | picture | motion | sound |
|---|---|---|---|---|---|
| 1 | 0.0–2.0 | Hook | seed at bottom-left, top rule draws, grid grows up | seed spring, rule wipe | seed pop, 3 ticks, kalimba high note |
| 2–3 | 2.0–6.0 | Statement | "SIX SKILLS. / ONE GARDEN." + subtitle | two mask wipes on the beat | ticks on each line, pad enters |
| 3.5–4 | 5.0–8.0 | Tour list | six skill ids, one per eighth | stagger + leaves | six ticks, rising motif |
| 4 | 8.0 | 01 motion-showreel | plate: render(t) preview, 3 frames, timeline | camera lands; plate springs 16 px | station pop, kick, kalimba root |
| 7 | 14.0 | 02 web-video-presentation | slide flips on click, themes, storyboard | cursor click at 2.6 s | kalimba +1 step |
| 10 | 20.0 | 03 web-design-engineer | browser, CTA click, tokens panel | panel slides in at 3.15 s | +1 step |
| 13 | 26.0 | 04 gpt-image-2 | prompt types, 6 tiles pop, selection frame | tile stagger 0.12 s | +1 step |
| 16 | 32.0 | 05 beautiful-article | URL → article.html, editorial page | page scrolls 5 px/s | +1 step |
| 19 | 38.0 | 06 kb-retriever | query types, 3 results, answer + citations | rows spring in | +1 step |
| 22 | 44.0 | Summary | "Six skills. One garden." + 3×2 cards + install line | 6 cards on eighths; impact | breath, impact, additive run |
| 25–30 | 50.0–60.0 | Outro | GARDEN SKILLS., command, URL, six-petal flower | wordmark wipes; flower blooms 55 s | breath, impact, bell, strip-back |

Signature moment: bar 27.5 (55 s) — the flower opens petal by petal, each petal
on a 0.12 s offset, while the vine holds the stem.
Ending: deliberate hold from 54.6 s; the last bell decays into the final frame.
</structure>

<build>
Single index.html on Canvas 2D, 9 world panels of 1920 px, virtual camera pans
between panel centres. All time from timeline.js (DUR, PANELS, CUES, SHOTS,
HOLDS, DROPS). Deterministic: no random, no timers, no CSS animation; seeded
hash only for leaf angles. Fonts self-hosted and awaited before READY.
Audio: score.mjs (tier 1), kalimba/marimba/sub/pad/shaker/rim + cue SFX.
Export: 30 fps, 1920×1080, dpr 2 for hairlines, subframes 2 for the pan.
</build>

<gotchas>
Canvas letterSpacing resets per draw; the intro grid and the global grid must
not double-draw; the vine must reach the end of each panel by the time the
camera lands; mini-demo labels must stay inside their 146 px frames; the
summary install line must not collide with the card grid.
</gotchas>

<start>
Delivered with a preview workspace and a 60 s MP4. Style and sound can be
swapped without touching the timeline: all panels read the same clock.
</start>
