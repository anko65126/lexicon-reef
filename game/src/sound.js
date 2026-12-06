// Tiny reef sounds, synthesized with WebAudio: a soft plip for picks, a
// rising chime for harvests, a low thud for refusals, a wash for the tide.
// Everything is guarded so a browser without audio simply stays silent.

let context = null;

function audio() {
  try {
    if (context === null) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      context = new Ctor();
    }
    if (context.state === "suspended") void context.resume();
    return context;
  } catch {
    return null;
  }
}

function tone(freq, seconds, type = "sine", volume = 0.08, delay = 0) {
  const ctx = audio();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + delay;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + seconds + 0.02);
  } catch {
    // A silent reef is still a playable reef.
  }
}

/** A short plip when a tile joins the word. */
export function pickSound() {
  tone(620, 0.07, "sine", 0.05);
}

/** A rising two-note chime, brighter for bigger harvests. */
export function harvestSound(points) {
  const base = points >= 120 ? 784 : points >= 70 ? 659 : 523;
  tone(base, 0.12, "triangle", 0.09);
  tone(base * 1.5, 0.18, "triangle", 0.09, 0.09);
}

/** A low thud when the reef refuses a word. */
export function refuseSound() {
  tone(160, 0.16, "square", 0.05);
}

/** A soft wash when the tide sweeps the bottom row. */
export function tideSound() {
  tone(220, 0.4, "sine", 0.05);
  tone(174, 0.5, "sine", 0.04, 0.12);
}

/** A small fanfare for the end of the round. */
export function endSound() {
  tone(523, 0.16, "triangle", 0.09);
  tone(659, 0.16, "triangle", 0.09, 0.14);
  tone(784, 0.3, "triangle", 0.1, 0.28);
}
