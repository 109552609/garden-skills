// timeline.js — single source of truth for picture and sound.
// 120 BPM · 4/4 · 30 bars = 60 s. Ten 6-second chapters (three bars each).

export const BPM = 120;
export const BEAT = 60 / BPM;   // 0.5 s
export const BAR = BEAT * 4;    // 2 s
export const b = n => n * BEAT;

export const DUR = 60;
export const FPS = 30;

// chapter start times — one full-frame composition each, hard cut on the bar
export const PANELS = [
  { id: 'slate',     t: 0,  label: '片头',        tc: '00:00' },
  { id: 'render',    t: 6,  label: '原理',        tc: '00:06' },
  { id: 'timeline',  t: 12, label: '时间轴',      tc: '00:12' },
  { id: 'frames',    t: 18, label: '逐帧',        tc: '00:18' },
  { id: 'checks',    t: 24, label: '验收',        tc: '00:24' },
  { id: 'formats',   t: 30, label: '画幅',        tc: '00:30' },
  { id: 'sound',     t: 36, label: '声音',        tc: '00:36' },
  { id: 'source',    t: 42, label: '源码',        tc: '00:42' },
  { id: 'styles',    t: 48, label: '风格',        tc: '00:48' },
  { id: 'outro',     t: 54, label: '收束',        tc: '00:54' },
];

export const SHOTS = PANELS.map((p, i) => ({
  id: p.id,
  t0: p.t,
  t1: i + 1 < PANELS.length ? PANELS[i + 1].t : DUR,
}));

// soft transition clicks sit exactly on the cut
export const CUTS = PANELS.slice(1).map(p => p.t);

export const CUES = [
  // slate
  { t: 0.4, sfx: 'tick' },
  { t: 1.3, sfx: 'tick' }, { t: 1.55, sfx: 'tick' },
  { t: 2.0, sfx: 'tick' }, { t: 2.25, sfx: 'tick' },
  { t: 4.6, sfx: 'tick' }, { t: 4.8, sfx: 'tick' }, { t: 5.0, sfx: 'tick' },
  // cuts
  ...CUTS.map(t => ({ t: t - 0.06, sfx: 'click' })),
  // render diagram
  { t: 6.5, sfx: 'tick' }, { t: 7.2, sfx: 'tick' }, { t: 8.0, sfx: 'tick' },
  // timeline
  { t: 12.5, sfx: 'tick' }, { t: 13.3, sfx: 'tick' },
  // projector ticks while frames fill
  ...Array.from({ length: 16 }, (_, i) => ({ t: 18.3 + i * 0.2, sfx: 'tick' })),
  // checklist
  { t: 24.45, sfx: 'tick' }, { t: 24.85, sfx: 'tick' }, { t: 25.25, sfx: 'tick' },
  { t: 25.65, sfx: 'tick' }, { t: 26.05, sfx: 'tick' },
  // formats / sound / source / styles
  { t: 30.5, sfx: 'tick' }, { t: 31.2, sfx: 'tick' },
  { t: 36.4, sfx: 'tick' }, { t: 37.2, sfx: 'tick' },
  { t: 42.4, sfx: 'tick' }, { t: 43.0, sfx: 'tick' },
  { t: 48.4, sfx: 'tick' }, { t: 49.0, sfx: 'tick' }, { t: 49.6, sfx: 'tick' },
  // outro
  { t: 54.0, sfx: 'impact' },
  { t: 55.6, sfx: 'shimmer' },
  { t: 58.4, sfx: 'shimmer' },
];

export const DROPS = [];

// deliberate holds: the slate title sits still on purpose
export const HOLDS = [[3.0, 5.35]];
