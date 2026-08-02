import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sfx } from "../hooks/useSound";

const FULL_TEXT_1 = "⚠️ Security Verification";
const FULL_TEXT_2 = "Are you really Madam Salma 👑 ?";

/**
 * Page 1 — a deadpan "security check" that immediately breaks character:
 * the "No" button flees the cursor because obviously nobody believes it.
 */
export default function SecurityCheck({ onVerified }) {
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [showButtons, setShowButtons] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noClicks, setNoClicks] = useState(0);
  const [showLiarPopup, setShowLiarPopup] = useState(false);
  const [showStopPopup, setShowStopPopup] = useState(false);

  // Typing animation effect for both lines, then reveal buttons.
  useEffect(() => {
    let i = 0;
    const t1 = setInterval(() => {
      setLine1(FULL_TEXT_1.slice(0, i + 1));
      i++;
      if (i >= FULL_TEXT_1.length) clearInterval(t1);
    }, 45);

    return () => clearInterval(t1);
  }, []);

  useEffect(() => {
    if (line1 !== FULL_TEXT_1) return;
    let j = 0;
    const t2 = setInterval(() => {
      setLine2(FULL_TEXT_2.slice(0, j + 1));
      j++;
      if (j >= FULL_TEXT_2.length) clearInterval(t2);
    }, 40);
    return () => clearInterval(t2);
  }, [line1]);

  useEffect(() => {
    if (line2 !== FULL_TEXT_2) return;
    const timer = setTimeout(() => setShowButtons(true), 2000);
    return () => clearTimeout(timer);
  }, [line2]);

  function runAway() {
    sfx.honk();
    const x = Math.random() * 220 - 110;
    const y = Math.random() * 140 - 70;
    setNoPos({ x, y });
    setNoClicks((c) => {
      const next = c + 1;
      if (next >= 5) {
        setShowStopPopup(true);
      } else {
        setShowLiarPopup(true);
        setTimeout(() => setShowLiarPopup(false), 900);
      }
      return next;
    });
  }

  const noDisabled = noClicks >= 5;

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-black overflow-hidden px-4">
      <div className="max-w-xl w-full text-center font-mono">
        <p className="text-red-400 text-xl sm:text-2xl tracking-wide">
          {line1}
          {line1.length < FULL_TEXT_1.length && (
            <span className="animate-pulse">▌</span>
          )}
        </p>
        <p className="mt-4 text-gray-200 text-lg sm:text-xl">
          {line2}
          {line1 === FULL_TEXT_1 && line2.length < FULL_TEXT_2.length && (
            <span className="animate-pulse">▌</span>
          )}
        </p>

        <AnimatePresence>
          {showButtons && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative mt-14 flex items-center justify-center gap-8 h-24 font-body"
            >
              <motion.button
                onClick={() => {
                  sfx.success();
                  onVerified();
                }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-candy-500 to-grape-500 text-white font-semibold shadow-candyGlow"
              >
                ✅ Yes, Obviously.
              </motion.button>

              <motion.button
                onClick={!noDisabled ? runAway : undefined}
                animate={{ x: noPos.x, y: noPos.y }}
                transition={{ type: "spring", stiffness: 300, damping: 12 }}
                whileHover={!noDisabled ? { scale: 1.05 } : {}}
                className={`px-6 py-3 rounded-full font-semibold border ${
                  noDisabled
                    ? "bg-gray-700/40 border-gray-600 text-gray-400 cursor-not-allowed"
                    : "bg-white/10 border-white/30 text-white"
                }`}
              >
                ❌ No.
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showLiarPopup && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              className="mt-6 inline-block bg-red-500/20 border border-red-400 text-red-200 px-4 py-2 rounded-xl"
            >
              Liar detected 😂
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showStopPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
          >
            <motion.div
              initial={{ scale: 0.7, rotate: -4 }}
              animate={{ scale: 1, rotate: 0 }}
              className="glass-card rounded-3xl p-8 text-center max-w-sm"
            >
              <p className="text-3xl mb-3">🙄</p>
              <p className="font-display text-2xl text-gold-300 mb-2">
                Stop lying Madam 😂
              </p>
              <p className="text-white/70 mb-6 text-sm">
                We both know the answer. Only "Yes" works now.
              </p>
              <button
                onClick={() => setShowStopPopup(false)}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-gold-400 to-candy-500 text-ink-950 font-semibold"
              >
                Fine, Yes 🙂
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
