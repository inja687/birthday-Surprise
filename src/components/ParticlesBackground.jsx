import { useMemo } from "react";
import { motion } from "framer-motion";

/**
 * Ambient drifting particles — small glowing dots that give every page
 * a "midnight confetti" atmosphere without being distracting.
 */
export default function ParticlesBackground({ count = 40 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 1,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: Math.random() * 10 + 8,
        delay: Math.random() * 6,
        color: ["#ff6fb5", "#ffd76a", "#b98cff", "#ffffff"][
          Math.floor(Math.random() * 4)
        ],
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Soft radial gradient wash */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,111,181,0.12),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(154,91,255,0.14),transparent_45%),radial-gradient(circle_at_50%_100%,rgba(244,185,62,0.08),transparent_50%)]" />
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.9, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
