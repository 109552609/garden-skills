// timeline.js — one clock for picture and sound.
// 120 BPM · 4/4 · 30 bars = 60 s. Ten six-second chapters (three bars each).

export const BPM = 120;
export const BEAT = 60 / BPM;   // 0.5 s
export const BAR = BEAT * 4;    // 2 s
export const b = n => n * BEAT;

export const DUR = 60;
export const FPS = 30;

export const PANELS = [
  { id: 'slate',    t: 0,  label: '片头',     tc: '00:00' },
  { id: 'what',     t: 6,  label: '它是什么', tc: '00:06' },
  { id: 'when',     t: 12, label: '何时用',   tc: '00:12' },
  { id: 'anatomy',  t: 18, label: '结构',     tc: '00:18' },
  { id: 'create',   t: 24, label: '创建',     tc: '00:24' },
  { id: 'start',    t: 30, label: '开局',     tc: '00:30' },
  { id: 'day',      t: 36, label: '一天',     tc: '00:36' },
  { id: 'context',  t: 42, label: '上下文',   tc: '00:42' },
  { id: 'limits',   t: 48, label: '边界',     tc: '00:48' },
  { id: 'outro',    t: 54, label: '收束',     tc: '00:54' },
];

export const SHOTS = PANELS.map((p, i) => ({
  id: p.id,
  t0: p.t,
  t1: i + 1 < PANELS.length ? PANELS[i + 1].t : DUR,
}));

export const CUTS = PANELS.slice(1).map(p => p.t);

export const CUES = [
  { t: 0.4, sfx: 'tick' },
  { t: 0.9, sfx: 'tick' }, { t: 1.18, sfx: 'tick' },
  { t: 1.46, sfx: 'tick' }, { t: 1.74, sfx: 'tick' },
  { t: 4.7, sfx: 'tick' }, { t: 4.95, sfx: 'tick' },
  ...CUTS.map(t => ({ t: t - 0.06, sfx: 'click' })),
  { t: 6.6, sfx: 'tick' }, { t: 6.95, sfx: 'tick' }, { t: 7.3, sfx: 'tick' },
  { t: 12.35, sfx: 'tick' }, { t: 12.7, sfx: 'tick' }, { t: 13.05, sfx: 'tick' },
  { t: 18.65, sfx: 'tick' }, { t: 19.05, sfx: 'tick' }, { t: 19.45, sfx: 'tick' },
  { t: 24.65, sfx: 'tick' }, { t: 25.2, sfx: 'tick' }, { t: 25.85, sfx: 'tick' }, { t: 26.4, sfx: 'tick' },
  { t: 30.6, sfx: 'tick' }, { t: 30.95, sfx: 'tick' }, { t: 31.3, sfx: 'tick' },
  { t: 31.65, sfx: 'tick' }, { t: 32.0, sfx: 'tick' },
  { t: 36.6, sfx: 'tick' }, { t: 36.95, sfx: 'tick' }, { t: 37.3, sfx: 'tick' }, { t: 37.65, sfx: 'tick' },
  { t: 42.55, sfx: 'tick' }, { t: 42.9, sfx: 'tick' }, { t: 43.25, sfx: 'tick' }, { t: 43.6, sfx: 'tick' },
  { t: 48.4, sfx: 'tick' }, { t: 48.75, sfx: 'tick' }, { t: 49.1, sfx: 'tick' }, { t: 49.45, sfx: 'tick' },
  { t: 54.0, sfx: 'impact' },
  { t: 55.6, sfx: 'shimmer' },
  { t: 58.4, sfx: 'shimmer' },
];

export const DROPS = [];

// the slate title is a deliberate hold; the wipe starts at 5.4 s
export const HOLDS = [[2.0, 5.45]];
