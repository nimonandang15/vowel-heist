// Vowel Heist — tiny synthesized sounds, no audio files: a short blip for a solved word, a
// low buzz for a wrong guess, a tick when the clock runs short. Everything is guarded, so a
// browser without audio (or one that blocks it before a gesture) simply stays silent.
let context = null;

function ctx() {
  if (context) return context;
  try {
    const AC = window.AudioContext ?? window.webkitAudioContext;
    if (!AC) return null;
    context = new AC();
  } catch {
    return null;
  }
  return context;
}

/** Play one note: `freq` in Hz, `ms` long, `type` an oscillator shape, `gain` 0..1. */
function note(freq, ms, type, gain) {
  const ac = ctx();
  if (!ac) return;
  try {
    if (ac.state === 'suspended') void ac.resume();
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, ac.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + ms / 1000);
    osc.connect(amp);
    amp.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + ms / 1000);
  } catch {
    // Sound is garnish: a failure here must never break the game.
  }
}

export const sfx = {
  /** Two rising notes when a word's vowels are restored. */
  solved() {
    note(523, 110, 'triangle', 0.12);
    setTimeout(() => note(784, 160, 'triangle', 0.12), 90);
  },
  /** A low buzz when a guess is wrong. */
  wrong() {
    note(160, 200, 'sawtooth', 0.07);
  },
  /** A soft click when a letter is typed. */
  type() {
    note(880, 30, 'square', 0.03);
  },
  /** A short tick when the clock drops under five seconds. */
  tick() {
    note(1200, 40, 'square', 0.04);
  },
  /** A little fanfare when the heist ends. */
  fanfare() {
    [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => note(f, 180, 'triangle', 0.1), i * 110));
  },
};
