// Four propellers, computed sample by sample on the browser's audio thread.
//
// Each blade passing makes a pressure pulse and chops the air noise. Blades are never identical and
// no two pulses match, which is what separates a propeller from a synthesizer note.
const MOST_BLADES = 3;

export class PropSynth {
  constructor(sampleRate, random = Math.random) {
    this.rate = sampleRate;
    this.random = random;
    this.wash = 0;
    this.blades = 3; // per propeller
    this.wantedWash = 0;
    this.motors = [1, 1.011, 0.993, 1.017].map((detune, i) => ({
      detune,
      turn: random(), // where the prop is, in revolutions
      hz: 0, wantedHz: 0, // revolutions per second
      level: 0, wantedLevel: 0,
      blades: Array.from({ length: MOST_BLADES }, () => 1 + (random() - 0.5) * 0.35),
      pulse: 1, // this blade passage's own strength
      passage: -1,
      drift: 0, // slow wander of speed
      low: 0, body: 0, air: 0, // noise filter memory
      left: i % 2 ? 0.62 : 0.38, // FR, FL, BR, BL
    }));
  }

  /** revs: rev/s for each motor. levels: 0..1 each. wash: 0..1 propwash. */
  set(revs, levels, wash, blades = 3) {
    this.blades = Math.min(blades, MOST_BLADES);
    this.motors.forEach((m, i) => {
      m.wantedHz = revs[i];
      m.wantedLevel = levels[i];
    });
    this.wantedWash = wash;
  }

  /** Fills left and right with the next stretch of sound. */
  render(left, right) {
    left.fill(0);
    right.fill(0);
    const { rate, random, blades } = this;
    const glide = 1 - Math.exp(-1 / (rate * 0.012));
    const wander = Math.exp(-1 / (rate * 0.05));
    const kick = Math.sqrt(1 - wander * wander);
    this.wash += (this.wantedWash - this.wash) * (1 - Math.exp(-left.length / (rate * 0.05)));
    for (const m of this.motors) {
      if (m.level < 1e-4 && m.wantedLevel < 1e-4) {
        m.hz = m.wantedHz;
        m.level = 0;
        continue;
      }
      // Air noise sits a few harmonics above the blade note and rises with it
      const note = Math.max(m.hz * blades, 20);
      const top = 1 - Math.exp((-2 * Math.PI * Math.min(note * 5 + 900, rate * 0.4)) / rate);
      const bottom = 1 - Math.exp((-2 * Math.PI * Math.min(note * 1.2 + 150, 6000)) / rate);
      const bright = Math.min(note / 1600, 1);
      for (let n = 0; n < left.length; n++) {
        m.hz += (m.wantedHz - m.hz) * glide;
        m.level += (m.wantedLevel - m.level) * glide;
        m.drift = m.drift * wander + (random() - 0.5) * 3.46 * kick;
        m.turn += (m.hz * m.detune * (1 + m.drift * (0.006 + 0.03 * this.wash))) / rate;
        if (m.turn >= 1) m.turn -= Math.floor(m.turn);
        const across = m.turn * blades;
        const passage = Math.floor(across);
        if (passage !== m.passage) {
          m.passage = passage;
          m.pulse = m.blades[passage % blades] * (1 + (random() - 0.5) * (0.3 + 0.7 * this.wash));
        }
        const a = (across - passage) * 2 * Math.PI;
        const tone =
          (Math.sin(a) + 0.55 * Math.sin(2 * a + 0.7) + (0.2 + 0.2 * bright) * Math.sin(3 * a + 1.9) +
            0.2 * bright * Math.sin(4 * a + 0.4) + 0.12 * bright * Math.sin(6 * a + 2.2)) * m.pulse;
        const white = random() * 2 - 1;
        m.low += (white - m.low) * top;
        m.body += (m.low - m.body) * top;
        m.air += (m.body - m.air) * bottom;
        const chop = 0.55 + 0.45 * Math.cos(a);
        const breath = (m.body - m.air) * chop * (1.5 + this.wash);
        const out = (tone * 0.1 + breath * 0.37) * m.level;
        left[n] += out * m.left;
        right[n] += out * (1 - m.left);
      }
    }
  }
}

if (typeof registerProcessor === 'function') {
  registerProcessor('props', class extends AudioWorkletProcessor {
    constructor() {
      super();
      this.synth = new PropSynth(sampleRate);
      this.port.onmessage = ({ data }) => this.synth.set(data.revs, data.levels, data.wash, data.blades);
    }

    process(_inputs, [output]) {
      this.synth.render(output[0], output[1] ?? new Float32Array(output[0].length));
      return true;
    }
  });
}
