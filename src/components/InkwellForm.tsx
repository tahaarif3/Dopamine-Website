"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface InkDrop {
  id: number;
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
}

interface InkwellFormProps {
  onSubmitVent: (text: string) => void;
}

export default function InkwellForm({ onSubmitVent }: InkwellFormProps) {
  const [ventText, setVentText] = useState("");
  const [inkSplashes, setInkSplashes] = useState<InkDrop[]>([]);
  const [isSplattering, setIsSplattering] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ventText.trim()) return;

    // Trigger submit callback
    onSubmitVent(ventText);

    // Ink Splatter Particle Burst
    setIsSplattering(true);
    const startX = 200; // approximate center of input
    const startY = 100;

    const newDrops: InkDrop[] = Array.from({ length: 30 }).map((_, idx) => {
      // Calculate random trajectories
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 8;
      const size = 6 + Math.random() * 20;

      return {
        id: Date.now() + idx,
        x: startX,
        y: startY,
        size,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
      };
    });

    setInkSplashes(newDrops);
    setVentText(""); // clear input

    // Reset splatter animations after 1s
    setTimeout(() => {
      setIsSplattering(false);
      setInkSplashes([]);
    }, 1000);
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="w-full flex flex-col items-center p-6 border-2 border-cyber-purple/40 bg-black/40 rounded-2xl relative shadow-[0_15px_30px_rgba(0,0,0,0.5)] overflow-hidden mt-6"
    >
      {/* Inkwell Form Area Split */}
      <div className="w-full flex flex-col md:flex-row gap-6 items-center">
        
        {/* Left Side: Illustrative Glowing Inkstone and Brush (Meok/Muk) */}
        <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 relative select-none">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full filter drop-shadow-[0_0_12px_rgba(157,78,221,0.6)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="goldFiligree" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffd700" />
                <stop offset="50%" stopColor="#b8860b" />
                <stop offset="100%" stopColor="#ffd700" />
              </linearGradient>
              <filter id="neonInkGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            
            {/* The Inkstone (벼루 - Byeoru) */}
            <path
              d="M 10 70 C 10 50, 90 50, 90 70 C 90 85, 10 85, 10 70 Z"
              fill="#1a1a24"
              stroke="url(#goldFiligree)"
              strokeWidth="2"
            />
            {/* Ink Pool inside inkstone */}
            <ellipse
              cx="50"
              cy="70"
              rx="30"
              ry="10"
              fill="#08080c"
              stroke="#ff007f"
              strokeWidth="1"
              filter="url(#neonInkGlow)"
            />
            
            {/* The Brush Holder (필탁 - Piltak) */}
            <path
              d="M 25 35 Q 35 25 45 35 M 45 35 Q 55 25 65 35"
              stroke="url(#goldFiligree)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* The Calligraphy Brush (붓 - But) */}
            <g transform="rotate(-30, 50, 40)">
              {/* Brush Handle */}
              <rect
                x="47"
                y="10"
                width="6"
                height="50"
                rx="2"
                fill="#8b5a2b"
                stroke="url(#goldFiligree)"
                strokeWidth="1"
              />
              {/* Gold ferrule */}
              <rect
                x="46"
                y="55"
                width="8"
                height="8"
                fill="url(#goldFiligree)"
              />
              {/* Brush Tip Hairs (white/dark transition) */}
              <path
                d="M 46 63 C 46 63, 44 75, 50 82 C 56 75, 54 63, 54 63 Z"
                fill="#e6e6e6"
              />
              {/* Wet ink tip */}
              <path
                d="M 47 72 C 47 72, 45 78, 50 82 C 55 78, 53 72, 53 72 Z"
                fill="#00f0ff"
                filter="url(#neonInkGlow)"
              />
            </g>
          </svg>
          {/* Label below inkstone */}
          <div className="absolute -bottom-1 left-0 right-0 text-center">
            <span className="text-[10px] font-traditional font-bold text-cyber-purple glow-purple-text">
              묵 (MUCK / INK)
            </span>
          </div>
        </div>

        {/* Right Side: parchment Scroll Textarea */}
        <div className="flex-1 w-full relative">
          
          {/* The Parchment Scroll Wrapper */}
          <div className="relative flex items-center w-full">
            {/* Left Roller */}
            <div className="absolute -left-2 top-0 bottom-0 w-3 md:w-4 bg-gradient-to-r from-[#5c3a21] via-[#8b5a2b] to-[#3a2211] rounded-l shadow-lg z-20 border-y-2 border-cyber-gold flex flex-col justify-between">
              <div className="w-full h-1 bg-cyber-gold" />
              <div className="w-full h-1 bg-cyber-gold" />
            </div>

            {/* The Parchment Sheet */}
            <div className="flex-1 min-h-[120px] scroll-parchment mx-1 md:mx-2 px-6 py-4 rounded-sm z-10 flex flex-col relative overflow-hidden">
              
              {/* Ink splatter overlay during submission */}
              <AnimatePresence>
                {isSplattering && (
                  <div className="absolute inset-0 bg-black/5 pointer-events-none z-30">
                    <svg className="w-full h-full">
                      {inkSplashes.map((drop) => (
                        <motion.circle
                          key={drop.id}
                          cx={drop.x}
                          cy={drop.y}
                          r={drop.size}
                          fill="#08080c"
                          initial={{ scale: 0, opacity: 1 }}
                          animate={{
                            x: drop.x + drop.vx * 15,
                            y: drop.y + drop.vy * 15,
                            scale: [1, 1.3, 1],
                            opacity: [1, 1, 0],
                          }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      ))}
                    </svg>
                  </div>
                )}
              </AnimatePresence>

              {/* Text Area */}
              <textarea
                value={ventText}
                onChange={(e) => setVentText(e.target.value.slice(0, 100))}
                placeholder="당신의 도파민을 앗아가는 것은 무엇인가요? 익명으로 털어놓으세요... (100자 내외)"
                className="w-full h-full bg-transparent resize-none border-none outline-none placeholder:text-amber-900/60 text-amber-950 font-semibold text-sm md:text-base leading-relaxed overflow-hidden font-serif"
                rows={3}
              />
              
              {/* Character Limit Indicator */}
              <div className="w-full flex justify-end text-[10px] md:text-xs text-amber-900/70 font-semibold font-mono mt-1 z-20">
                {ventText.length} / 100자
              </div>
            </div>

            {/* Right Roller */}
            <div className="absolute -right-2 top-0 bottom-0 w-3 md:w-4 bg-gradient-to-l from-[#5c3a21] via-[#8b5a2b] to-[#3a2211] rounded-r shadow-lg z-20 border-y-2 border-cyber-gold flex flex-col justify-between">
              <div className="w-full h-1 bg-cyber-gold" />
              <div className="w-full h-1 bg-cyber-gold" />
            </div>
          </div>
        </div>
      </div>

      {/* Ornate Gold Filigree "내다 버리기" Submit Button */}
      <motion.button
        type="submit"
        disabled={!ventText.trim()}
        whileHover={ventText.trim() ? { scale: 1.03, boxShadow: "0 0 20px #ffd700" } : {}}
        whileTap={ventText.trim() ? { scale: 0.98 } : {}}
        className={`mt-6 w-full py-3.5 border-double border-4 font-display text-lg md:text-xl font-bold tracking-widest transition-all duration-300 rounded-lg flex items-center justify-center gap-2 select-none
          ${
            ventText.trim()
              ? "bg-gradient-to-r from-cyber-purple via-black to-cyber-purple border-cyber-gold text-cyber-gold cursor-pointer shadow-[0_0_12px_rgba(255,215,0,0.3)] hover:text-white"
              : "bg-gray-950/40 border-gray-800 text-gray-600 cursor-not-allowed"
          }
        `}
      >
        <Sparkles className="w-5 h-5 text-cyber-gold animate-pulse" />
        내다 버리기 (Throw It Away)
      </motion.button>
    </form>
  );
}
