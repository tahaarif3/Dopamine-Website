"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  angle: number;
  distance: number;
}

interface PopupText {
  id: number;
  text: string;
  x: number;
  y: number;
  colorClass: string;
  rotate: number;
}

interface JadeOrbZoneProps {
  onVent: () => void;
}

const ONOMATOPOEIA = ["쾅!", "빡!", "후련해!", "사이다!", "쩍!", "부셔!", "펑!"];
const POPUP_COLORS = [
  "text-cyber-green border-cyber-green shadow-[0_0_15px_rgba(57,255,20,0.8)]",
  "text-cyber-cyan border-cyber-cyan shadow-[0_0_15px_rgba(0,240,255,0.8)]",
  "text-cyber-pink border-cyber-pink shadow-[0_0_15px_rgba(255,0,127,0.8)]",
  "text-cyber-gold border-cyber-gold shadow-[0_0_15px_rgba(255,215,0,0.8)]",
];

export default function JadeOrbZone({ onVent }: JadeOrbZoneProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [popups, setPopups] = useState<PopupText[]>([]);
  const [isShaking, setIsShaking] = useState(false);
  const [isOrbVisible, setIsOrbVisible] = useState(true);
  const [counter, setCounter] = useState(0);

  const handleOrbStrike = (e: React.MouseEvent<HTMLDivElement>) => {
    onVent(); // increment score
    setCounter((prev) => prev + 1);

    // Screen Shake Trigger
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 300);

    // Get Click position relative to the zone
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Temporarily hide the main orb to show "smash" and particle explosion
    setIsOrbVisible(false);
    setTimeout(() => setIsOrbVisible(true), 250);

    // Generate Particles
    const newParticles: Particle[] = Array.from({ length: 24 }).map((_, idx) => {
      const angle = Math.random() * 360;
      const distance = 80 + Math.random() * 140;
      const size = 12 + Math.random() * 24;
      const colors = ["#00ffa3", "#00f0ff", "#a3c1ad", "#0c4d34", "#5f9ea0"];
      const randColor = colors[Math.floor(Math.random() * colors.length)];

      return {
        id: Date.now() + idx,
        x: clickX,
        y: clickY,
        size,
        color: randColor,
        angle,
        distance,
      };
    });

    setParticles((prev) => [...prev, ...newParticles]);

    // Clear particles after animation
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 800);

    // Generate Webtoon Text Popup
    const randomWord = ONOMATOPOEIA[Math.floor(Math.random() * ONOMATOPOEIA.length)];
    const randomColorClass = POPUP_COLORS[Math.floor(Math.random() * POPUP_COLORS.length)];
    const randomRotate = -25 + Math.random() * 50;

    const newPopup: PopupText = {
      id: Date.now() + 100,
      text: randomWord,
      x: clickX + (Math.random() * 60 - 30),
      y: clickY - 40 - Math.random() * 30,
      colorClass: randomColorClass,
      rotate: randomRotate,
    };

    setPopups((prev) => [...prev, newPopup]);

    // Clear popups after animation
    setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.id !== newPopup.id));
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 border-2 border-cyber-purple/40 bg-black/40 rounded-2xl relative shadow-[0_15px_30px_rgba(0,0,0,0.5)] overflow-hidden min-h-[350px] w-full select-none">
      {/* Plaque Header */}
      <div className="absolute top-4 px-6 py-1 bg-gradient-to-r from-cyber-purple via-black to-cyber-purple border border-cyber-cyan/50 rounded-full shadow-[0_0_10px_rgba(0,240,255,0.2)]">
        <span className="font-traditional text-lg md:text-xl font-bold tracking-widest text-cyber-cyan glow-cyan-text">
          스트레스 타격존 (Strike Zone)
        </span>
      </div>

      {/* Shake container */}
      <motion.div
        animate={
          isShaking
            ? {
                x: [-12, 12, -10, 10, -6, 6, -3, 3, 0],
                y: [-8, 8, -6, 6, -4, 4, -2, 2, 0],
              }
            : { x: 0, y: 0 }
        }
        transition={{ duration: 0.3 }}
        className="relative flex items-center justify-center w-full h-64 mt-6 cursor-pointer"
        onClick={handleOrbStrike}
      >
        {/* Shaded, Glossy 3D-looking Jade/Celadon Orb */}
        <AnimatePresence mode="wait">
          {isOrbVisible && (
            <motion.div
              key="jade-orb"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                y: [0, -10, 0]
              }}
              exit={{ scale: 0.3, opacity: 0, transition: { duration: 0.15 } }}
              transition={{
                scale: { type: "spring", stiffness: 300, damping: 15 },
                y: { repeat: Infinity, duration: 3.5, ease: "easeInOut" }
              }}
              className="relative w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden shadow-[inset_-12px_-12px_35px_rgba(0,0,0,0.85),inset_12px_12px_25px_rgba(255,255,255,0.4),0_15px_40px_rgba(0,255,163,0.55),0_0_80px_rgba(0,255,163,0.25)] border-4 border-cyber-jade/60 bg-gradient-to-br from-[#e0fbf1] via-[#00ffa3] to-[#043322] group"
            >
              {/* Highlight shine */}
              <div className="absolute top-3 left-6 w-14 h-8 bg-white/40 rounded-full blur-[1px] rotate-[-25deg] pointer-events-none group-hover:scale-105 transition-transform" />
              <div className="absolute top-2.5 left-8 w-6 h-3 bg-white/60 rounded-full blur-[0.5px] rotate-[-25deg] pointer-events-none" />
              
              {/* Internal patterns (ceramic glaze veins) */}
              <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" viewBox="0 0 100 100">
                <path d="M10 50 Q30 20 50 80 T90 50" fill="none" stroke="#004d30" strokeWidth="1.5" />
                <path d="M20 10 Q60 50 30 90" fill="none" stroke="#004d30" strokeWidth="1" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Shards (Particles) Container */}
        <div className="absolute inset-0 pointer-events-none overflow-visible">
          {particles.map((p) => {
            const rad = (p.angle * Math.PI) / 180;
            const targetX = Math.cos(rad) * p.distance;
            const targetY = Math.sin(rad) * p.distance;

            return (
              <motion.div
                key={p.id}
                initial={{ x: p.x, y: p.y, scale: 1, opacity: 1, rotate: 0 }}
                animate={{
                  x: p.x + targetX,
                  y: p.y + targetY,
                  scale: 0.1,
                  opacity: 0,
                  rotate: p.angle * 3,
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute rounded-sm"
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  boxShadow: `0 0 10px ${p.color}, 0 0 20px ${p.color}`,
                  clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)", // shard shape
                }}
              />
            );
          })}
        </div>

        {/* Webtoon text popups */}
        <AnimatePresence>
          {popups.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: p.x, y: p.y, scale: 0.4, opacity: 0, rotate: p.rotate }}
              animate={{
                y: p.y - 100,
                scale: [0.4, 1.4, 1.2],
                opacity: 1,
              }}
              exit={{ opacity: 0, scale: 0.8, y: p.y - 140 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={`absolute px-4 py-2 border-3 bg-black/95 rounded-xl font-display text-4xl md:text-5xl font-black uppercase tracking-wider z-50 pointer-events-none select-none`}
              style={{
                left: 0,
                top: 0,
                WebkitTextStroke: "2px #000",
              }}
            >
              <span className={p.colorClass}>{p.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Strike Instruction Hint */}
      <div className="text-center mt-3">
        <p className="text-xs md:text-sm font-traditional text-cyber-gold glow-gold-text font-bold uppercase tracking-widest animate-bounce">
          마구 타격해서 분을 푸세요! (CLICK TO BREAK)
        </p>
      </div>
    </div>
  );
}
