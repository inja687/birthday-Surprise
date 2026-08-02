import { motion } from "framer-motion";
import { useState } from "react";

const CARDS = [
  {
    eyebrow: "🚨 Breaking News",
    title: "Today's most dangerous birthday girl has escaped.",
    body: "Authorities advise: approach with cake, not caution.",
    footer: "Reward: One Chocolate 🍫",
    accent: "from-candy-500/30 to-transparent",
  },
  {
    eyebrow: "🏛️ Government Notice",
    title: "Madam Salma has officially become one year older.",
    body: "Still acting like 16. No further comment.",
    footer: "Status: Unchanged, as expected",
    accent: "from-grape-500/30 to-transparent",
  },
  {
    eyebrow: "⚠️ Warning",
    title: "Unlimited drama detected in the vicinity.",
    body: "Levels are rising. Do not attempt to argue with Madam.",
    footer: "Proceed with cake immediately.",
    accent: "from-gold-400/30 to-transparent",
  },
  {
    eyebrow: "⏳ Loading...",
    title: "Calculating Madam's age.",
    body: "Error 404: number too cute to compute.",
    footer: "Try again never.",
    accent: "from-candy-500/30 to-transparent",
  },
  {
    eyebrow: "🤖 AI Analysis",
    title: "Full personality scan complete.",
    stats: [
      ["Beauty", "9999%"],
      ["Attitude", "100%"],
      ["Anger", "Loading..."],
      ["Food Lover", "Infinite"],
    ],
    accent: "from-grape-500/30 to-transparent",
  },
];

/**
 * A row of tappable "roast" cards — half joke-newspaper, half diagnostic
 * report, all affectionate teasing.
 */
export default function RoastCards({ onContinue }) {
  const [flipped, setFlipped] = useState({});

  return (
    <section className="relative min-h-screen w-full py-20 px-4 flex flex-col items-center bg-gradient-to-b from-ink-950 to-ink-900">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-3xl sm:text-4xl gradient-text text-center mb-3"
      >
        Official Reports on Madam Salma 👑
      </motion.h2>
      <p className="text-white/50 text-center mb-12 max-w-md text-sm">
        Tap a card to flip it. Everything here is 100% legally accurate.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full">
        {CARDS.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setFlipped((f) => ({ ...f, [i]: !f[i] }))}
            className={`glass-card rounded-2xl p-6 cursor-pointer bg-gradient-to-br ${card.accent} hover:scale-[1.03] transition-transform`}
          >
            <p className="text-xs uppercase tracking-widest text-gold-300 font-semibold mb-3">
              {card.eyebrow}
            </p>
            <p className="font-display text-lg text-white mb-2 leading-snug">
              {card.title}
            </p>

            {card.stats ? (
              <div className="mt-3 space-y-1 text-sm text-white/70">
                {card.stats.map(([label, value]) => (
                  <div key={label} className="flex justify-between">
                    <span>{label}</span>
                    <span className="font-mono text-candy-400">{value}</span>
                  </div>
                ))}
              </div>
            ) : (
              <>
                {flipped[i] && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-white/70 text-sm mb-3"
                  >
                    {card.body}
                  </motion.p>
                )}
                <p className="text-xs text-white/40 italic">
                  {flipped[i] ? card.footer : "(tap to reveal)"}
                </p>
              </>
            )}
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={onContinue}
        className="mt-14 px-8 py-3 rounded-full bg-gradient-to-r from-grape-500 to-candy-500 text-white font-bold shadow-candyGlow"
      >
        Take the Official Quiz ➜
      </motion.button>
    </section>
  );
}
