import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { sfx } from "../hooks/useSound";

const GIFT_ITEMS = [
  { emoji: "🎂", label: "A Giant Birthday Cake" },
  { emoji: "💐", label: "Flowers" },
  { emoji: "🧸", label: "Teddy Bear" },
  { emoji: "🍫", label: "Chocolate" },
  { emoji: "👑", label: "A Golden Crown" },
];

/**
 * A click-to-open animated gift box. Opening it "explodes" into a
 * spread of birthday items plus a closing message.
 */
export default function GiftBox({ onContinue }) {
  const [opened, setOpened] = useState(false);

  function open() {
    sfx.sparkle();
    confetti({
      particleCount: 120,
      spread: 90,
      startVelocity: 45,
      origin: { y: 0.6 },
      colors: ["#ffd76a", "#ff6fb5", "#b98cff"],
    });
    setOpened(true);
  }

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-20 bg-gradient-to-b from-ink-950 to-[#1d0f30]">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-3xl sm:text-4xl gradient-text text-center mb-10"
      >
        A Gift, Just for You
      </motion.h2>

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key="box"
            onClick={open}
            animate={{ y: [0, -10, 0], rotate: [0, -2, 2, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            className="text-8xl sm:text-9xl drop-shadow-[0_0_25px_rgba(255,215,106,0.4)]"
            aria-label="Open the gift"
          >
            🎁
          </motion.button>
        ) : (
          <motion.div
            key="opened"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center"
          >
            <div className="flex flex-wrap items-center justify-center gap-6 max-w-lg mb-8">
              {GIFT_ITEMS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0, y: 40 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: i * 0.15, type: "spring" }}
                  className="flex flex-col items-center glass-card rounded-2xl px-5 py-4"
                >
                  <span className="text-5xl mb-2">{item.emoji}</span>
                  <span className="text-xs text-white/70 text-center">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="font-display text-xl sm:text-2xl text-gold-300 text-center mb-8"
            >
              For the Queen, Madam Salma 👑
            </motion.p>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={onContinue}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-candy-500 to-grape-500 text-white font-bold shadow-candyGlow"
            >
              See the Memory Wall ➜
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
