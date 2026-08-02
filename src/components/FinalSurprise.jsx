import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import FloatingEmojis from "./FloatingEmojis";

/**
 * The grand finale — repeated firework bursts + confetti + a magical
 * gradient backdrop + the biggest text on the whole site.
 */
export default function FinalSurprise() {
  useEffect(() => {
    const interval = setInterval(() => {
      confetti({
        particleCount: 80,
        startVelocity: 55,
        spread: 360,
        origin: {
          x: Math.random(),
          y: Math.random() * 0.4,
        },
        colors: ["#ff6fb5", "#ffd76a", "#b98cff", "#ffffff"],
      });
    }, 800);

    // Big opening burst
    confetti({
      particleCount: 200,
      spread: 160,
      origin: { y: 0.6 },
    });

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 bg-[radial-gradient(circle_at_50%_30%,#3a1a5c,transparent_60%),radial-gradient(circle_at_20%_80%,#5c1a3a,transparent_55%),#0b0714]">
      <FloatingEmojis emojis={["🎉", "🎊", "✨", "💖", "🎈"]} count={30} />

      <motion.h1
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: "spring" }}
        className="relative z-10 font-display text-4xl sm:text-6xl lg:text-7xl text-center gradient-text drop-shadow-2xl leading-tight"
      >
        🎉 HAPPY BIRTHDAY <br /> MADAM SALMA 👑
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="relative z-10 mt-8 text-white/60 text-center italic"
      >
        Made with ❤️ by your favorite friend.
      </motion.p>
    </section>
  );
}
