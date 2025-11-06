"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

interface IntroProps {
  onComplete: () => void;
}

export function Intro({ onComplete }: IntroProps) {
  const [stage, setStage] = useState<"drawing" | "fading" | "curtain">(
    "drawing"
  );

  useEffect(() => {
    // Drawing stage: 3 seconds
    const drawingTimer = setTimeout(() => {
      setStage("fading");
    }, 3000);

    // Fading stage: 1 second
    const fadingTimer = setTimeout(() => {
      setStage("curtain");
    }, 4000);

    // Curtain stage: 1.5 seconds, then complete
    const curtainTimer = setTimeout(() => {
      onComplete();
    }, 5500);

    return () => {
      clearTimeout(drawingTimer);
      clearTimeout(fadingTimer);
      clearTimeout(curtainTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Logo Drawing Animation */}
        <AnimatePresence mode="wait">
          {(stage === "drawing" || stage === "fading") && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: stage === "fading" ? 0 : 1,
                scale: stage === "fading" ? 1.1 : 1,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="relative flex items-center justify-center"
            >
              <motion.div
                className="relative"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src="/jasmin optic svg.svg"
                  alt="Jasmine Optic"
                  width={500}
                  height={80}
                  className="h-auto w-[500px]"
                  priority
                  style={{
                    filter: stage === "drawing" ? "none" : "blur(0px)",
                  }}
                />
                
                {/* Animated overlay that reveals the logo */}
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0 }}
                  transition={{
                    duration: 2.5,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.3,
                  }}
                  style={{ transformOrigin: "left" }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Curtain Effect */}
        <AnimatePresence>
          {stage === "curtain" && (
            <>
              {/* Left Curtain */}
              <motion.div
                className="absolute left-0 top-0 h-full w-1/2 bg-[#4A7568]"
                initial={{ x: 0 }}
                animate={{ x: "-100%" }}
                transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
              />
              {/* Right Curtain */}
              <motion.div
                className="absolute right-0 top-0 h-full w-1/2 bg-[#4A7568]"
                initial={{ x: 0 }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
              />
            </>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

