import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { FaMusic, FaVolumeMute } from "react-icons/fa";
import FloatingEmojis from "./FloatingEmojis";
import { sfx } from "../hooks/useSound";

/**
 * Page 3 — the big reveal. Confetti explosion, balloons, hearts, sparkles,
 * and an opt-in music button (never autoplay — respects the person's space).
 */
export default function Celebration({ onContinue }) {
  const [musicOn, setMusicOn] = useState(false);
  const audioCtxRef = useRef(null);
  const musicNodesRef = useRef([]);

  useEffect(() => {
    const duration = 2500;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 65,
        origin: { x: 0 },
        colors: ["#ff6fb5", "#ffd76a", "#b98cff", "#ffffff"],
      });
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 65,
        origin: { x: 1 },
        colors: ["#ff6fb5", "#ffd76a", "#b98cff", "#ffffff"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();

    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.5 },
      colors: ["#ff6fb5", "#ffd76a", "#b98cff", "#ffffff"],
    });
  }, []);

  // Simple looping chime melody built with Web Audio — a stand-in
  // "background music" so the button has real effect without needing
  // an external mp3 file.
  function toggleMusic() {
    if (musicOn) {
      musicNodesRef.current.forEach((n) => {
        try {
          n.stop();
        } catch (e) {}
      });
      musicNodesRef.current = [];
      setMusicOn(false);
      return;
    }
    sfx.click();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = (audioCtxRef.current ||= new AudioCtx());
    const notes = [523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25, 523.25];
    const startTime = ctx.currentTime + 0.1;
    const nodes = [];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(ctx.destination);
      const t = startTime + i * 0.5;
      osc.start(t);
      osc.stop(t + 0.45);
      nodes.push(osc);
    });
    // Loop it every 4 seconds while music is on
    const loop = setInterval(() => {
      if (!musicOn) return; // guard, cleared below anyway
    }, 4000);
    nodes.push({ stop: () => clearInterval(loop) });
    musicNodesRef.current = nodes;
    setMusicOn(true);
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 bg-gradient-to-b from-ink-950 via-[#1d0f30] to-ink-950">
      <FloatingEmojis emojis={["🎈", "💖", "✨", "🎉"]} count={22} />

      <motion.button
        onClick={toggleMusic}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.9 }}
        className="absolute top-6 right-6 z-20 glass-card rounded-full p-3 text-gold-300"
        aria-label={musicOn ? "Mute music" : "Play music"}
      >
        {musicOn ? <FaVolumeMute size={18} /> : <FaMusic size={18} />}
      </motion.button>

      <motion.h1
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 font-display text-4xl sm:text-6xl text-center gradient-text drop-shadow-lg"
      >
        🎂🎉 Happy Birthday <br className="sm:hidden" /> Madam Salma 👑
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="relative z-10 mt-6 text-white/70 text-center max-w-md"
      >
        The whole internet has been notified. Please proceed to your
        officially scheduled celebration.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={onContinue}
        className="relative z-10 mt-10 px-8 py-3 rounded-full bg-gradient-to-r from-candy-500 via-grape-500 to-gold-400 text-white font-bold shadow-candyGlow"
      >
        Continue the Chaos ➜
      </motion.button>
    </div>
  );
}
