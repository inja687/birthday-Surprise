import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import ParticlesBackground from "./components/ParticlesBackground";
import SecurityCheck from "./components/SecurityCheck";
import LoadingCrash from "./components/LoadingCrash";
import Celebration from "./components/Celebration";
import RoastCards from "./components/RoastCards";
import Quiz from "./components/Quiz";
import GiftBox from "./components/GiftBox";
import MemoryWall from "./components/MemoryWall";
import DeletingSadness from "./components/DeletingSadness";
import FinalLetter from "./components/FinalLetter";
import FinalSurprise from "./components/FinalSurprise";

// The whole experience is one linear story, gated stage by stage.
// Each stage's "continue" action bumps this index forward.
const STAGES = [
  "security",
  "loading",
  "celebration",
  "roasts",
  "quiz",
  "gift",
  "memories",
  "deleting",
  "letter",
  "finale",
];

export default function App() {
  const [stageIndex, setStageIndex] = useState(0);
  const stage = STAGES[stageIndex];

  const next = () => setStageIndex((i) => Math.min(i + 1, STAGES.length - 1));

  return (
    <div className="relative min-h-screen w-full bg-ink-950 text-white font-body">
      <ParticlesBackground />

      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          {stage === "security" && <SecurityCheck onVerified={next} />}
          {stage === "loading" && <LoadingCrash onDone={next} />}
          {stage === "celebration" && <Celebration onContinue={next} />}
          {stage === "roasts" && <RoastCards onContinue={next} />}
          {stage === "quiz" && <Quiz onContinue={next} />}
          {stage === "gift" && <GiftBox onContinue={next} />}
          {stage === "memories" && <MemoryWall onContinue={next} />}
          {stage === "deleting" && <DeletingSadness onDone={next} />}
          {stage === "letter" && <FinalLetter onContinue={next} />}
          {stage === "finale" && <FinalSurprise />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
