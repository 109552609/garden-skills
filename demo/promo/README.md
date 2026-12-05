# Garden Skills — 60 s promo

A one-minute release film for the six skills in this repository, made with the
[`motion-showreel`](../../skills/motion-showreel) skill: a deterministic
`render(t)` page rendered to H.264, with an AI-synthesized score on the same
timeline.

- **Video:** `garden-skills-promo.mp4` — 60.000 s · 1920×1080 · 30 fps ·
  H.264 + AAC · −14 LUFS
- **Poster:** `poster.png` — frame at 57 s
- **Brief:** `brief.md` — direction, structure, sound plan and review notes
- **Source:** `source/` — `index.html`, `timeline.js`, `score.mjs`

## What it shows

| Time | Section |
|---|---|
| 0–8 s | Seed, grid grows, "SIX SKILLS. ONE GARDEN." |
| 8–14 s | 01 motion-showreel |
| 14–20 s | 02 web-video-presentation |
| 20–26 s | 03 web-design-engineer |
| 26–32 s | 04 gpt-image-2 |
| 32–38 s | 05 beautiful-article |
| 38–44 s | 06 kb-retriever |
| 44–50 s | Summary + install command |
| 50–60 s | Wordmark, URL, six-petal flower |

Every specimen is drawn in code from the skills' real behaviour; no invented
numbers or screenshots.

## Rebuild

```bash
# from a motion-showreel project scaffold
cp demo/promo/source/index.html .
cp demo/promo/source/timeline.js .
cp demo/promo/source/score.mjs .

# fonts (OFL): Instrument Sans, JetBrains Mono, Fraunces
# audio: kalimba / marimba / sub / pad / shaker / rim, built from score.mjs
node scripts/audio.mjs build score.mjs

# 1800 frames, 2 subframes for the pans
SKILL=skills/motion-showreel sh build.sh --subframes 2
```

`index.html` is the whole film: nine 1920 px world panels, a camera that pans
between them, and six live miniatures. `timeline.js` holds the 120 BPM grid,
panel starts, cues and holds — change the copy or timing there, then re-render.
