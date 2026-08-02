import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sfx } from "../hooks/useSound";

const OPTIONS = ["Pizza 🍕", "Cake 🎂", "Shopping 🛍️", "Everything 😂❤️"];

/**
 * A "quiz" with a single, rigged, entirely correct answer.
 */
export default function Quiz({ onContinue }) {
  const [answered, setAnswered] = useState(false);

  function pick() {
    sfx.success();
    setAnswered(true);
  }

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-20 bg-gradient-to-b from-ink-900 to-ink-950">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-3xl sm:text-4xl gradient-text text-center mb-2"
      >
        The Official Birthday Quiz
      </motion.h2>
      <p className="text-white/60 text-center mb-10">
        What does Madam Salma deserve today?
      </p>

      <AnimatePresence mode="wait">
        {!answered ? (
          <motion.div
            key="options"
            exit={{ opacity: 0, scale: 0.9 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full"
          >
            {OPTIONS.map((opt) => (
              <motion.button
                key={opt}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={pick}
                className="glass-card rounded-2xl py-5 px-4 text-white font-semibold hover:shadow-goldGlow transition-shadow"
              >
                {opt}
              </motion.button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-3xl p-8 text-center max-w-sm"
          >
            <p className="text-4xl mb-3">🎉</p>
            <p className="text-white/60 text-sm mb-1">Correct answer:</p>
            <p className="font-display text-2xl text-gold-300">
              Everything 😂❤️
            </p>
            <p className="text-white/50 text-sm mt-3">
              (Trick question. There was only ever one right answer.)
            </p>

            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={onContinue}
              className="mt-8 px-6 py-3 rounded-full bg-gradient-to-r from-gold-400 to-candy-500 text-ink-950 font-bold"
            >
              Claim Your Gift 🎁
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
