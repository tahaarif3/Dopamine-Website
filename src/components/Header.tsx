"use client";

import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

interface HeaderProps {
  totalVents: number;
}

export default function Header({ totalVents }: HeaderProps) {
  const controls = useAnimation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Trigger a wild arcade neon pulsing sequence when a new vent is added
    controls.start({
      scale: [1, 1.25, 0.9, 1.1, 1],
      color: ["#00f0ff", "#ff007f", "#ffd700", "#39ff14", "#00f0ff"],
      textShadow: [
        "0 0 8px #00f0ff, 0 0 20px #00f0ff",
        "0 0 15px #ff007f, 0 0 35px #ff007f",
        "0 0 15px #ffd700, 0 0 35px #ffd700",
        "0 0 15px #39ff14, 0 0 35px #39ff14",
        "0 0 8px #00f0ff, 0 0 20px #00f0ff",
      ],
      transition: { duration: 0.8, ease: "easeOut" },
    });
  }, [totalVents, controls]);

  const formattedCount = String(totalVents).padStart(5, "0");

  return (
    <header className="flex flex-col items-center justify-center pt-3 pb-8 w-full text-center select-none z-30">
      {/* Title */}
      <h1 className="text-6xl md:text-8xl font-display tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyber-pink via-cyber-purple to-cyber-cyan filter drop-shadow-[0_0_15px_rgba(255,0,127,0.8)] hover:scale-105 transition-transform duration-300 cursor-pointer">
        공분
        <span className="text-3xl md:text-4xl font-traditional text-cyber-cyan glow-cyan-text block md:inline md:ml-4">
          (Gong-Boon)
        </span>
      </h1>

      <p className="mt-3 text-sm md:text-base font-traditional tracking-[0.25em] text-cyber-purple glow-purple-text font-bold uppercase">
        사이버 조선도파민 스트레스 해소 구역
      </p>

      {/* Retro Arcade Marquee Scoreboard */}
      <div className="mt-6 relative px-8 py-3.5 bg-cyber-slate border-2 border-cyber-pink shadow-[0_0_20px_rgba(255,0,127,0.5),inset_0_0_15px_rgba(255,0,127,0.3)] rounded-lg overflow-hidden max-w-xs md:max-w-md w-full">
        {/* LED Scanlines overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.18)_1.5px,transparent_1.5px)] bg-[size:4px_4px] pointer-events-none z-10" />

        <div className="relative z-20 flex flex-col items-center">
          <span className="text-[10px] md:text-xs font-traditional font-bold text-cyber-gold tracking-widest uppercase mb-1.5 flex items-center gap-1.5 led-pulse">
            <span className="w-2.5 h-2.5 rounded-full bg-cyber-gold animate-ping" />
            오늘의 총 분풀이 • TODAY VENTS
          </span>

          {/* LED Dot Matrix Number Display */}
          <motion.div
            animate={controls}
            className="text-4xl md:text-5xl font-digital font-bold text-cyber-cyan glow-cyan-text tracking-[0.3em] pl-[0.3em] py-2 bg-black/60 border border-cyber-purple/50 rounded shadow-[inset_0_0_10px_rgba(0,0,0,0.8)]"
          >
            {formattedCount}
          </motion.div>
        </div>

        {/* Decorative corner brackets (Traditional design detail) */}
        <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-cyber-cyan" />
        <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-cyber-cyan" />
        <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-cyber-cyan" />
        <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-cyber-cyan" />
      </div>
    </header>
  );
}
