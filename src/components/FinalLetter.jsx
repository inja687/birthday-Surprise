import { motion } from "framer-motion";

/**
 * The one sincere beat in the whole site — a straightforward, warm
 * birthday letter, no jokes, before the final fireworks moment.
 */
export default function FinalLetter({ onContinue }) {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center px-4 py-20 bg-gradient-to-b from-ink-950 to-[#160c26]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="glass-card rounded-3xl max-w-xl w-full p-8 sm:p-12 text-center"
      >
        <p className="text-white/50 text-sm mb-6">Dear Madam Salma,</p>

        <p className="font-display text-xl sm:text-2xl text-white leading-relaxed mb-6">
          Another year, <br />
          another adventure, <br />
          another reason to smile.
        </p>

        <p className="text-white/70 leading-relaxed mb-6">
          Thank you for making the people around you happier just by being
          yourself. May your dreams come true. Stay healthy. Stay happy.
          Keep smiling.
        </p>

        <p className="font-display text-2xl sm:text-3xl gradient-text mb-8">
          Happy Birthday, Queen ❤️
        </p>

        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          onClick={onContinue}
          className="px-8 py-3 rounded-full bg-gradient-to-r from-gold-400 to-candy-500 text-ink-950 font-bold shadow-goldGlow"
        >
          I Have One Last Surprise ✨
        </motion.button>
      </motion.div>
    </section>
  );
}
