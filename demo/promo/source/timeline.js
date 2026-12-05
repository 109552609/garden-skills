// timeline.js — single source of truth for picture and sound.
// 120 BPM · 4/4 · 30 bars = 60 s.

export const BPM = 120;
export const BEAT = 60 / BPM;   // 0.5 s
export const BAR = BEAT * 4;    // 2 s
export const b = n => n * BEAT;
export const revealOn = (hit, dur, reveal = 0) => hit - reveal * dur;

export const DUR = 60;

// section start times (seconds) — one world panel each
export const PANELS = [
  { id: 'intro', t: 0 },
  { id: 'motion-showreel', t: 8 },
  { id: 'web-video-presentation', t: 14 },
  { id: 'web-design-engineer', t: 20 },
  { id: 'gpt-image-2', t: 26 },
  { id: 'beautiful-article', t: 32 },
  { id: 'kb-retriever', t: 38 },
  { id: 'summary', t: 44 },
  { id: 'outro', t: 50 },
];

export const SHOTS = PANELS.map((p, i) => ({
  id: p.id,
  t0: p.t,
  t1: i + 1 < PANELS.length ? PANELS[i + 1].t : DUR,
}));

export const PAN = 0.55;   // camera travel time, lands exactly on the section start

export const CUES = [
  { t: 0.5, sfx: 'pop' },                       // seed
  { t: 0.95, sfx: 'tick' }, { t: 1.2, sfx: 'tick' }, { t: 1.45, sfx: 'tick' },
  { t: 1.2, sfx: 'whoosh' },                    // seed stretches into the vine
  { t: 1.7, sfx: 'tick' }, { t: 2.05, sfx: 'tick' },   // two title lines
  { t: 4.4, sfx: 'tick' }, { t: 4.55, sfx: 'tick' }, { t: 4.7, sfx: 'tick' },
  { t: 4.85, sfx: 'tick' }, { t: 5.0, sfx: 'tick' }, { t: 5.15, sfx: 'tick' },
  // pan whooshes start slightly before the cut so the peak lands on the new panel
  ...[8, 14, 20, 26, 32, 38, 44, 50].map(t => ({ t: t - 0.45, sfx: 'whoosh' })),
  { t: 8, sfx: 'pop' },
  { t: 14, sfx: 'pop' },
  { t: 20, sfx: 'pop' },
  { t: 26, sfx: 'pop' },
  { t: 32, sfx: 'pop' },
  { t: 38, sfx: 'pop' },
  { t: 44, sfx: 'impact' },
  { t: 44.25, sfx: 'tick' }, { t: 44.5, sfx: 'tick' }, { t: 44.75, sfx: 'tick' },
  { t: 45, sfx: 'tick' }, { t: 45.25, sfx: 'tick' }, { t: 45.5, sfx: 'tick' },
  { t: 50, sfx: 'impact' },
  { t: 51.4, sfx: 'shimmer' },
  { t: 53.0, sfx: 'pop' },
  { t: 55.0, sfx: 'shimmer' },
];

export const HOLDS = [[54.6, DUR]];
export const DROPS = [44, 50];
