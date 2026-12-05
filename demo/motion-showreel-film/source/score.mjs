// score.mjs — a clock shop: projector ticks, woodblock cuts, a low D pedal.
// Ten chapters over 30 bars; the picture cuts are also the musical cuts.
import { DUR, BPM, CUES, PANELS } from './timeline.js';
export { DUR };

const endOf = i => (i + 1 < PANELS.length ? PANELS[i + 1].t : DUR);

export default function score(S) {
  S.tempo(BPM);
  S.space({ room: 0.55, damp: 0.45, width: 0.9 });

  const perc = S.bus('perc', { gain: 0.5, reverb: 0.12 });
  const low = S.bus('low', { gain: 0.44, duck: 0.3 });
  const music = S.bus('music', { gain: 0.46, reverb: 0.28, duck: 0.4, highpass: 140 });
  const air = S.bus('air', { gain: 0.2, reverb: 0.5, highpass: 900 });
  const sfx = S.bus('sfx', { gain: 0.5, reverb: 0.2 });

  const dorian = S.scale('D4', 'dorian');
  const roots = ['D3', 'F3', 'G3', 'A3', 'C4', 'G3', 'F3', 'D3', 'A3', 'D3'];
  const voicings = ['quartal4', 'quartal', 'quartal4', 'quartal4', 'quartal', 'quartal4', 'quartal4', 'quartal', 'quartal4', 'quartal4'];

  // one pad + sub per chapter, with air before the last hit
  PANELS.forEach((p, i) => {
    const t0 = p.t, t1 = endOf(i);
    const last = i === PANELS.length - 1;
    const breath = i === PANELS.length - 2 ? 0.5 : 0;
    const dur = last ? 6.2 : (t1 - t0) - breath + 0.4;
    music.add(S.pad(S.chord(roots[i], voicings[i]), dur, {
      cutoff: 520 + i * 70,
      attack: i === 0 ? 1.6 : 0.5,
      release: last ? 1.6 : 0.5,
      voices: 4,
      cents: 7,
    }), t0 - 0.2, { gain: i === 0 ? 0.16 : 0.3 });
    low.add(S.sub('D2', last ? 6.4 : (t1 - t0) + 0.2, { harm: 0.18 }), t0, { gain: i === 0 ? 0.26 : 0.34 });
  });

  air.add(S.ambience(DUR, { kind: 'room', amount: 0.3 }), 0, { gain: 0.12 });

  // 1 · slate: a clock. Two pitches alternate on the eighth note.
  for (let k = 0; k < 12; k++) {
    const t = k * 0.5;
    perc.add(S.tick({ tone: k % 2 ? 1.14 : 1 }), t, { gain: k % 2 ? 0.12 : 0.2, pan: k % 2 ? 0.25 : -0.2 });
    if (k % 2 === 0) perc.add(S.rim({ tone: 0.7, decay: 0.02 }), t, { gain: 0.1, pan: -0.1 });
  }
  low.add(S.boom({ size: 0.7 }), 0.05, { gain: 0.22 });
  air.add(S.riser(1.4, { from: 240, to: 2600 }), 4.6, { gain: 0.16 });

  // 2 · render(t): a clean pluck cell, one note per bar
  [6.0, 7.0, 8.0, 9.0, 10.0, 11.0].forEach((t, k) => {
    music.add(S.pluck(dorian(k % 5) + 12, 0.9, { bright: 0.5 }), t + 0.06, { gain: 0.3, pan: -0.2 + (k % 3) * 0.2 });
  });

  // 3 · timeline: shaker eighths, rim on the back beat
  for (let bar = 6; bar < 9; bar++) {
    const t = S.bar(bar);
    S.steps('x.x.x.x.x.x.x.x.', 0.5).forEach((bt, k) => {
      perc.add(S.shaker({ decay: 0.05, tone: 1.05 }), t + S.beat(bt), { gain: k % 2 ? 0.08 : 0.15, pan: k % 2 ? 0.3 : -0.2 });
    });
    S.steps('..x...x...x...x.', 0.5).forEach(bt => {
      perc.add(S.rim({ decay: 0.025, tone: 0.95 }), t + S.beat(bt), { gain: 0.2, pan: 0.12 });
    });
    low.add(S.bass(S.midi(roots[2]) - 12, 1.6, { cutoff: 320, sub: 0.5 }), t, { gain: 0.28 });
  }

  // 4 · frames: a projector. Sixteenths, then thirty-seconds as the counter races.
  for (let k = 0; k < 14; k++) {
    perc.add(S.tick({ tone: 1.3 }), 18.15 + k * 0.25, { gain: 0.13, pan: (k % 4 - 1.5) * 0.15 });
  }
  for (let k = 0; k < 18; k++) {
    perc.add(S.tick({ tone: 1.5 }), 21.6 + k * 0.125, { gain: 0.1, pan: (k % 4 - 1.5) * 0.15 });
  }
  for (let k = 0; k < 4; k++) perc.add(S.hat({ decay: 0.05 }), 18 + k * 0.5, { gain: 0.08, pan: 0.3 });

  // 5 · checks: a blip per passed row
  [24.45, 24.85, 25.25, 25.65, 26.05].forEach((t, k) => {
    air.add(S.blip(S.midi(['E6', 'G6', 'A6', 'B6', 'D7'][k]), 0.07), t, { gain: 0.2, pan: -0.4 + k * 0.2 });
  });

  // 6 · formats: marimba arpeggio, one shape per bar
  [30, 31, 32, 33, 34, 35].forEach((t, k) => {
    [0, 4, 7, 11].forEach((d, j) => {
      music.add(S.mallet(dorian((k + j) % 6) + 12, 0.8, { material: 'marimba', bright: 0.55 }), t + 0.05 + j * 0.42,
        { gain: 0.26 - j * 0.03, pan: -0.3 + j * 0.2 });
    });
  });

  // 7 · sound: keys under a slow noise swell, cut line marked by a click
  [36, 37, 38, 39].forEach((t, k) => {
    music.add(S.keys(S.chord(roots[6], 'quartal4'), 1.6, { decay: 1.2, index: 2.2 }), t + 0.1, { gain: 0.2 });
  });
  air.add(S.riser(2.6, { from: 400, to: 5200 }), 36.2, { gain: 0.1 });
  perc.add(S.click({ tone: 0.9 }), 39.6, { gain: 0.35, pan: -0.1 });

  // 8 · source: typewriter clicks as the code lines land
  for (let k = 0; k < 9; k++) perc.add(S.click({ tone: 1.1 + (k % 3) * 0.1 }), 42.35 + k * 0.16, { gain: 0.12, pan: 0.2 });

  // 9 · styles: an additive run up the scale
  [0, 2, 4, 7, 9, 11, 12, 14].forEach((d, k) => {
    music.add(S.mallet(dorian(d) + 12, 0.7, { material: 'kalimba' }), 48.1 + k * 0.19, { gain: 0.24, pan: -0.5 + k * 0.13 });
  });
  for (let bar = 24; bar < 27; bar++) {
    S.steps('x.x.x.x.x.x.x.x.', 0.5).forEach((bt, k) => {
      perc.add(S.shaker({ decay: 0.04, tone: 1.12 }), S.bar(bar) + S.beat(bt), { gain: k % 2 ? 0.06 : 0.11, pan: 0.25 });
    });
  }

  // 10 · outro: one hit, then bells and a pad tail
  low.add(S.bass(S.midi('D2'), 4.6, { cutoff: 260, sub: 0.7 }), 54, { gain: 0.36 });
  air.add(S.bell(S.midi('D6'), 3.4, { ratio: 3.5, index: 3 }), 54.9, { gain: 0.24 });
  air.add(S.bell(S.midi('A6'), 3.0, { ratio: 2, index: 2 }), 57.2, { gain: 0.15 });
  air.add(S.mallet(dorian(7) + 12, 2.4, { material: 'vibes' }), 56.1, { gain: 0.16, pan: 0.25 });

  // every cue on the shared timeline
  for (const c of CUES) {
    if (c.sfx === 'tick') sfx.add(S.tick({ tone: 1.05 }), c.t, { gain: 0.12 });
    if (c.sfx === 'click') sfx.add(S.click({ tone: 1.2 }), c.t, { gain: 0.16 });
    if (c.sfx === 'impact') sfx.add(S.impact({ size: 0.85 }), c.t, { gain: 0.4 });
    if (c.sfx === 'shimmer') sfx.add(S.shimmer(1.8, { root: S.midi('D5') }), c.t, { gain: 0.2 });
  }
}
