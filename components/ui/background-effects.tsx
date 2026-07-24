"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Dot {
  left: number;
  top: number;
  drift: number;
  duration: number;
}

export const BackgroundEffects = ({ count = 30 }: { count?: number }) => {
  // Random positions are generated after mount so the server and client markup match.
  const [dots, setDots] = useState<Dot[]>([]);

  useEffect(() => {
    setDots(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        drift: Math.random() * 20 - 10,
        duration: 3 + Math.random() * 2,
      }))
    );
  }, [count]);

  return (
    <>
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {dots.map((dot, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-black/5 rounded-full"
            style={{ left: `${dot.left}%`, top: `${dot.top}%` }}
            animate={{
              y: [0, -30, 0],
              x: [0, dot.drift, 0],
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: dot.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(#00000008 1px, transparent 1px), linear-gradient(90deg, #00000008 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
    </>
  );
};
