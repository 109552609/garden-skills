// score.mjs — a garden of small, precise sounds: kalimba drops, shaker leaves,
// a low D pedal and ticks that sit on the grid. No four-on-the-floor, no drop.
import { DUR, BPM, CUES, PANELS } from './timeline.js';
export { DUR };

const sectionEnd = i => (i + 1 < PANELS.length ? PANELS[i + 1].t : DUR);

export default function score(S) {
  S.tempo(BPM);
  S.space({ room: 0.62, damp: 0.42, width: 0.95 });

  const perc = S.bus('perc', { gain: 0.5, reverb: 0.1 });
  const low = S.bus('low', { gain: 0.55, duck: 0.35 });
  const music = S.bus('music', { gain: 0.5, reverb: 0.3, duck: 0.45, highpass: 150 });
  const air = S.bus('air', { gain: 0.18, reverb: 0.55, highpass: 1200 });
  const sfx = S.bus('sfx', { gain: 0.5, reverb: 0.22 });

  const dorian = S.scale('D4', 'dorian');
  const voicings = ['quartal4', 'quartal4', 'quartal', 'quartal4'];

  // pad bed + sub pedal, one per panel
  PANELS.forEach((p, i) => {
    const t0 = p.t, t1 = sectionEnd(i);
    const root = ['D3', 'E3', 'F3', 'G3'][i % 4];
    const breath = (i === 6 || i === 7) ? 0.65 : 0;      // leave air before the 44 s / 50 s hits
    const last = i === PANELS.length - 1;
    const gain = i === 0 ? 0.2 : i <= 6 ? 0.42 + i * 0.022 : 0.34;
    const dur = last ? 8.8 : (t1 - t0) - breath;
    music.add(S.pad(S.chord(root, voicings[i % 4]), dur,
      { cutoff: i === 0 ? 380 : 620 + i * 90, attack: 0.9, release: last ? 1.2 : breath ? 0.22 : 1.6, voices: 4, cents: 9 }),
      t0 - 0.35, { gain });
    low.add(S.sub('D2', last ? 9.0 : (t1 - t0) - breath + 0.15, { harm: 0.2 }), t0, { gain: i === 0 ? 0.3 : 0.46 });
  });

  air.add(S.ambience(DUR, { kind: 'room', amount: 0.35 }), 0, { gain: 0.12 });

  // shaker leaves + rim grid while the tour runs
  for (let bar = 4; bar < 25; bar++) {
    const t = S.bar(bar);
    const breathAt = tt => (tt > 43.5 && tt < 44.01) || (tt > 49.5 && tt < 50.01);
    S.steps('x.x.x.x.x.x.x.x.', 0.5).forEach((bt, k) => {
      const tt = t + S.beat(bt);
      if (breathAt(tt)) return;
      perc.add(S.shaker({ decay: 0.05, tone: 1.1 }), tt,
        { gain: k % 2 ? 0.09 : 0.18, pan: k % 2 ? 0.35 : -0.25 });
    });
    S.steps('..x...x...x...x.', 0.5).forEach((bt, k) => {
      const tt = t + S.beat(bt);
      if (breathAt(tt)) return;
      perc.add(S.rim({ decay: 0.03, tone: 0.9 }), tt, { gain: 0.15, pan: 0.15 });
    });
  }

  // soft half-time kick on each station (never four-on-the-floor)
  PANELS.slice(1, 8).forEach(p => {
    perc.add(S.kick({ decay: 0.32, click: 0.25, drive: 0.15 }), p.t, { gain: 0.45 });
    perc.add(S.kick({ decay: 0.26, click: 0.2 }), p.t + 2.75, { gain: 0.24 });
    S.duck(p.t, 0.5);
  });

  // kalimba motif per skill: root, fifth, ninth; a marimba answer later
  PANELS.slice(1, 7).forEach((p, i) => {
    const root = dorian(i);
    const motif = [root + 12, root + 19, root + 26];
    motif.forEach((n, k) => {
      music.add(S.mallet(n, 1.4, { material: 'kalimba', bright: 0.55 }), p.t + 0.06 + k * 0.5,
        { gain: 0.4 - k * 0.06, pan: -0.2 + k * 0.2 });
    });
    music.add(S.mallet(root + 7, 1.1, { material: 'marimba' }), p.t + 2.7, { gain: 0.24, pan: 0.15 });
    music.add(S.mallet(motif[1], 1.2, { material: 'kalimba' }), p.t + 3.3, { gain: 0.2, pan: 0.3 });
    low.add(S.bass(root - 12, 1.4, { cutoff: 380, sub: 0.55, envAmt: 2 }), p.t, { gain: 0.38 });
  });

  // summary: an additive run of the same scale
  const sum = 44;
  [0, 2, 4, 7, 9, 12, 14, 16].forEach((d, k) => {
    music.add(S.mallet(dorian(d) + 12, 0.9, { material: 'kalimba' }), sum + k * 0.16,
      { gain: 0.28, pan: -0.5 + k * 0.13 });
  });
  low.add(S.bass(S.midi('D2'), 3.4, { cutoff: 320, sub: 0.6 }), sum, { gain: 0.5 });

  // outro: strip back to pad and high, ringing tones
  const out = 50;
  air.add(S.bell(S.midi('D6'), 3.2, { ratio: 3.5, index: 3 }), out + 1.4, { gain: 0.28 });
  air.add(S.mallet(dorian(7) + 12, 2.2, { material: 'vibes' }), out + 3.0, { gain: 0.2, pan: 0.3 });
  air.add(S.bell(S.midi('A6'), 3.0, { ratio: 2, index: 2 }), out + 6.6, { gain: 0.18 });
  air.add(S.mallet(dorian(5) + 24, 1.6, { material: 'kalimba' }), 0.5, { gain: 0.18, pan: 0.2 });
  air.add(S.mallet(dorian(2) + 24, 1.6, { material: 'kalimba' }), 1.2, { gain: 0.15, pan: -0.2 });

  // every cue on the shared timeline
  let tickI = 0;
  for (const c of CUES) {
    if (c.sfx === 'tick') {
      sfx.add(S.tick({ tone: 1 + (tickI % 3) * 0.08 }), c.t,
        { gain: 0.15, pan: ((tickI++ % 5) - 2) * 0.2 });
    }
    if (c.sfx === 'pop') sfx.add(S.pop(S.midi('A5')), c.t, { gain: 0.28 });
    if (c.sfx === 'whoosh') sfx.add(S.whoosh(0.5), c.t - 0.25, { gain: 0.3 });
    if (c.sfx === 'impact') {
      sfx.add(S.impact({ size: 0.8 }), c.t, { gain: 0.42 });
      low.add(S.sub('D1', 1.2, { harm: 0.3 }), c.t, { gain: 0.5 });
    }
    if (c.sfx === 'shimmer') sfx.add(S.shimmer(1.8, { root: S.midi('D5') }), c.t, { gain: 0.24 });
  }
}
