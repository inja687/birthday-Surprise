import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sfx } from "../hooks/useSound";

const STEPS = [20, 40, 60, 80, 99];

/**
 * Page 2 — a birthday countdown that pretends to load, then "crashes"
 * because Madam Salma is, allegedly, a system-breaking level of beautiful.
 */
export default function LoadingCrash({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [crashed, setCrashed] = useState(false);

  useEffect(() => {
    if (stepIndex >= STEPS.length) {
      const t = setTimeout(() => {
        setCrashed(true);
        sfx.error();
      }, 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setProgress(STEPS[stepIndex]);
      sfx.pop();
      setStepIndex((s) => s + 1);
    }, 700);
    return () => clearTimeout(t);
  }, [stepIndex]);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950 px-4">
      <div className="max-w-md w-full text-center">
        <AnimatePresence mode="wait">
          {!crashed ? (
            <motion.div key="loading" exit={{ opacity: 0, y: -10 }}>
              <p className="font-display text-2xl sm:text-3xl text-gold-300 mb-2">
                🎂 Loading Birthday Surprise...
              </p>
              <p className="text-white/50 text-sm mb-8">
                Please wait while we prepare something Madam-sized.
              </p>

              <div className="w-full h-5 rounded-full bg-white/10 overflow-hidden border border-white/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-candy-500 via-grape-500 to-gold-400"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
              <p className="mt-3 font-mono text-white/70 text-lg">{progress}%</p>
            </motion.div>
          ) : (
            <motion.div
              key="crash"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card rounded-3xl p-8"
            >
              <p className="text-4xl mb-3">💥</p>
              <p className="font-display text-xl sm:text-2xl text-red-300 mb-2">
                System Crashed
              </p>
              <p className="text-white/70 mb-6">
                Reason: Madam Salma 👑 is too beautiful for this server to
                handle.
              </p>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  sfx.success();
                  onDone();
                }}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-candy-500 to-gold-400 text-ink-950 font-bold shadow-goldGlow"
              >
                Restart Happiness 🔁
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
