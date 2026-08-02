import { motion } from "framer-motion";

const NOTES = [
  { text: "You are awesome.", rotate: -6, color: "bg-candy-500/20" },
  { text: "Keep smiling.", rotate: 4, color: "bg-gold-400/20" },
  { text: "Stay blessed.", rotate: -3, color: "bg-grape-500/20" },
  { text: "Never stop annoying your friends 😂", rotate: 5, color: "bg-candy-500/20" },
  { text: "Your laugh is contagious.", rotate: -5, color: "bg-gold-400/20" },
  { text: "Forever the drama & the delight.", rotate: 3, color: "bg-grape-500/20" },
];

/**
 * A scattered "sticky note" wall — each note tilts slightly and wiggles
 * on hover, like it's pinned to a real corkboard.
 */
export default function MemoryWall({ onContinue }) {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-20 bg-gradient-to-b from-[#1d0f30] to-ink-950">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-3xl sm:text-4xl gradient-text text-center mb-12"
      >
        The Memory Wall
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 max-w-3xl w-full mb-14">
        {NOTES.map((note, i) => (
          <motion.div
            key={note.text}
            initial={{ opacity: 0, scale: 0.7, rotate: 0 }}
            whileInView={{ opacity: 1, scale: 1, rotate: note.rotate }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: "spring" }}
            whileHover={{ scale: 1.08, rotate: 0 }}
            className={`glass-card ${note.color} rounded-xl p-5 text-center text-white/90 text-sm font-medium shadow-lg`}
          >
            {note.text}
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={onContinue}
        className="px-8 py-3 rounded-full bg-gradient-to-r from-grape-500 to-gold-400 text-ink-950 font-bold shadow-goldGlow"
      >
        One More Thing ➜
      </motion.button>
    </section>
  );
}
