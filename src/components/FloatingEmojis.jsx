import { useMemo } from "react";
import { motion } from "framer-motion";

/**
 * Floating emoji field — balloons, hearts, sparkles, whatever fits the
 * moment. Purely decorative, pointer-events disabled so it never blocks UI.
 */
export default function FloatingEmojis({
  emojis = ["🎈", "💖", "✨"],
  count = 16,
}) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        left: Math.random() * 100,
        size: Math.random() * 22 + 18,
        duration: Math.random() * 8 + 10,
        delay: Math.random() * 8,
      })),
    [emojis, count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {items.map((it) => (
        <motion.span
          key={it.id}
          className="absolute select-none"
          style={{
            left: `${it.left}%`,
            fontSize: it.size,
            top: "100%",
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: "-120vh", opacity: [0, 1, 1, 0], rotate: [0, 15, -15, 0] }}
          transition={{
            duration: it.duration,
            delay: it.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {it.emoji}
        </motion.span>
      ))}
    </div>
  );
}
