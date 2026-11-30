/**
 * A soft, generated tanpura-style drone (Web Audio API) used when no music
 * file has been added. Entirely synthesised in the browser, so there is no
 * copyright concern and nothing extra to download.
 */

const SA = 138.59; // C#3
// Classic tuning: Pa (lower), Sa, Sa, Sa (lower octave)
const STRINGS = [SA * 0.75, SA, SA, SA / 2];
const PLUCK_GAP = 1.25; // seconds between strings
const CYCLE_REST = 0.9; // pause after the fourth string
const LEVEL = 0.26;

function makeWave(ctx, from, to, exponent) {
  const n = to + 1;
  const real = new Float32Array(n);
  const imag = new Float32Array(n);
  for (let h = from; h <= to; h++) imag[h] = 1 / Math.pow(h, exponent);
  return ctx.createPeriodicWave(real, imag);
}

function makeImpulse(ctx, seconds, decay) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  return buffer;
}

export function createDrone() {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;

  let ctx;
  try {
    ctx = new AC();
  } catch {
    return null;
  }

  const master = ctx.createGain();
  master.gain.value = 0;
  const compressor = ctx.createDynamicsCompressor();
  master.connect(compressor).connect(ctx.destination);

  const bus = ctx.createBiquadFilter();
  bus.type = 'lowpass';
  bus.frequency.value = 2400;
  bus.Q.value = 0.4;

  const dry = ctx.createGain();
  dry.gain.value = 0.75;
  const wet = ctx.createGain();
  wet.gain.value = 0.5;
  const reverb = ctx.createConvolver();
  reverb.buffer = makeImpulse(ctx, 3.4, 2.8);

  bus.connect(dry).connect(master);
  bus.connect(reverb).connect(wet).connect(master);

  const body = makeWave(ctx, 1, 6, 1.1);
  const jawari = makeWave(ctx, 3, 18, 0.75);

  function pluck(freq, t) {
    const o1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    o1.setPeriodicWave(body);
    o1.frequency.value = freq;
    g1.gain.setValueAtTime(0.0001, t);
    g1.gain.exponentialRampToValueAtTime(0.32, t + 0.02);
    g1.gain.exponentialRampToValueAtTime(0.0005, t + 6.5);

    // The "jawari" shimmer: upper harmonics that bloom slightly after the pluck.
    const o2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    o2.setPeriodicWave(jawari);
    o2.frequency.value = freq * 1.0016;
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(0.09, t + 0.45);
    g2.gain.exponentialRampToValueAtTime(0.0005, t + 5.2);

    o1.connect(g1).connect(bus);
    o2.connect(g2).connect(bus);
    o1.start(t);
    o2.start(t);
    o1.stop(t + 6.6);
    o2.stop(t + 5.3);
  }

  let nextTime = 0;
  let index = 0;
  let timer = null;

  function schedule() {
    while (nextTime < ctx.currentTime + 1.6) {
      pluck(STRINGS[index], nextTime);
      nextTime += PLUCK_GAP + (index === STRINGS.length - 1 ? CYCLE_REST : 0);
      index = (index + 1) % STRINGS.length;
    }
  }

  function fadeTo(value, seconds) {
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(value, now + seconds);
  }

  return {
    /** Must be called from a user gesture (click / tap). */
    play() {
      const resumed = ctx.state === 'suspended' ? ctx.resume() : Promise.resolve();
      return resumed.then(() => {
        if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.1;
        schedule();
        if (!timer) timer = window.setInterval(schedule, 400);
        fadeTo(LEVEL, 2.5);
      });
    },
    pause() {
      fadeTo(0, 0.4);
      window.clearInterval(timer);
      timer = null;
      return new Promise((resolve) =>
        window.setTimeout(() => {
          ctx.suspend().finally(resolve);
        }, 450),
      );
    },
  };
}
