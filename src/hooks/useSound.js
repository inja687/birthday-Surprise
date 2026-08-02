// Tiny Web Audio helper for playful sound effects.
// We generate tones on the fly instead of shipping audio files, so the
// project runs immediately with zero missing assets.

let ctx;
function getCtx() {
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    ctx = new AudioCtx();
  }
  return ctx;
}

function tone({ freq = 440, duration = 0.15, type = "sine", volume = 0.2, delay = 0 }) {
  try {
    const audioCtx = getCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = volume;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const startTime = audioCtx.currentTime + delay;
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  } catch (e) {
    // Audio isn't critical to the experience — fail silently.
  }
}

export const sfx = {
  // Playful "boing" for the runaway "No" button
  honk: () => {
    tone({ freq: 220, duration: 0.12, type: "square", volume: 0.15 });
    tone({ freq: 180, duration: 0.15, type: "square", volume: 0.12, delay: 0.08 });
  },
  // Descending "error" blip
  error: () => {
    tone({ freq: 320, duration: 0.15, type: "sawtooth", volume: 0.12 });
    tone({ freq: 220, duration: 0.2, type: "sawtooth", volume: 0.12, delay: 0.12 });
  },
  // Bright "success" chime
  success: () => {
    tone({ freq: 523.25, duration: 0.14, type: "triangle", volume: 0.16 });
    tone({ freq: 659.25, duration: 0.14, type: "triangle", volume: 0.16, delay: 0.12 });
    tone({ freq: 783.99, duration: 0.2, type: "triangle", volume: 0.18, delay: 0.24 });
  },
  // Soft click for general UI taps
  click: () => tone({ freq: 700, duration: 0.06, type: "sine", volume: 0.12 }),
  // Gift-opening sparkle
  sparkle: () => {
    [880, 1046.5, 1318.5, 1568].forEach((f, i) =>
      tone({ freq: f, duration: 0.12, type: "triangle", volume: 0.14, delay: i * 0.08 })
    );
  },
  // Warm "pop" for confetti / celebration beats
  pop: () => tone({ freq: 500, duration: 0.1, type: "square", volume: 0.14 }),
};
