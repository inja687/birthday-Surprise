import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sfx } from "../hooks/useSound";

const TASKS = [
  "Deleting all homework...",
  "Deleting stress...",
  "Deleting sadness...",
];

/**
 * A fake system-cleanup screen — checks off imaginary tasks, then declares
 * "Success. Only happiness remaining." Simple, but it lands emotionally.
 */
export default function DeletingSadness({ onDone }) {
  const [doneCount, setDoneCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (doneCount >= TASKS.length) {
      const t = setTimeout(() => {
        setFinished(true);
        sfx.success();
      }, 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      sfx.click();
      setDoneCount((c) => c + 1);
    }, 900);
    return () => clearTimeout(t);
  }, [doneCount]);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center px-4 bg-black">
      <div className="max-w-md w-full font-mono text-left">
        {TASKS.map((task, i) => (
          <motion.p
            key={task}
            initial={{ opacity: 0 }}
            animate={{ opacity: i < doneCount || (i === doneCount && !finished) ? 1 : i < doneCount ? 1 : 0.2 }}
            className="text-white/70 text-sm sm:text-base mb-2"
          >
            {i < doneCount ? "✅ " : "⏳ "}
            {task}
          </motion.p>
        ))}

        <AnimatePresence>
          {finished && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8"
            >
              <p className="text-green-400 text-lg mb-2">✅ Success.</p>
              <p className="font-display text-2xl sm:text-3xl gradient-text mb-8">
                Only happiness remaining.
              </p>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={onDone}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-candy-500 to-grape-500 text-white font-bold shadow-candyGlow"
              >
                Read Your Letter ➜
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
