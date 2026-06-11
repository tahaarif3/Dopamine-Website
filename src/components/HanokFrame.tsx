"use client";

import React from "react";

interface HanokFrameProps {
  children: React.ReactNode;
}

export default function HanokFrame({ children }: HanokFrameProps) {
  return (
    <div className="relative min-h-screen w-full flex flex-col hanji-bg text-gray-100 overflow-x-hidden selection:bg-cyber-pink selection:text-white">
      {/* Intricate Dancheong Side Pillars */}
      <div 
        className="fixed top-0 left-0 h-full w-4 md:w-8 dancheong-pattern z-40 border-r border-cyber-pink shadow-[0_0_15px_rgba(255,0,127,0.3)] animate-[dancheong-shift_20s_linear_infinite]" 
        style={{ backgroundSize: "100% 80px" }}
      />
      <div 
        className="fixed top-0 right-0 h-full w-4 md:w-8 dancheong-pattern z-40 border-l border-cyber-pink shadow-[0_0_15px_rgba(255,0,127,0.3)] animate-[dancheong-shift_20s_linear_infinite]" 
        style={{ backgroundSize: "100% 80px" }}
      />

      {/* Cyber-Hanok Giwa Roof Frame at the top */}
      <div className="relative w-full z-50 px-4 md:px-8 pt-3">
        <div className="w-full relative h-12 md:h-16 filter drop-shadow-[0_4px_15px_rgba(255,0,127,0.6)]">
          {/* Glowing neon tubes representing the traditional roof outline */}
          <svg
            viewBox="0 0 1200 100"
            className="w-full h-full"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="neonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff007f" />
                <stop offset="25%" stopColor="#9d4edd" />
                <stop offset="50%" stopColor="#00f0ff" />
                <stop offset="75%" stopColor="#9d4edd" />
                <stop offset="100%" stopColor="#ff007f" />
              </linearGradient>
              <filter id="neonGlow" x="-10%" y="-30%" width="120%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            
            {/* The sweeping main roof beam (Yongmaru) */}
            <path
              d="M 20 40 Q 600 85 1180 40"
              stroke="url(#neonGrad)"
              strokeWidth="7"
              strokeLinecap="round"
              filter="url(#neonGlow)"
            />
            {/* Secondary neon highlight line */}
            <path
              d="M 30 48 Q 600 90 1170 48"
              stroke="#00f0ff"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.85"
              filter="url(#neonGlow)"
            />

            {/* Glowing Giwa Tile Ridges (repetition) */}
            {Array.from({ length: 32 }).map((_, i) => {
              const xStart = 50 + i * 35;
              // Calculate y position based on the Yongmaru quadratic curve equation
              // Q(t) = (1-t)^2 * P0 + 2(1-t)t * P1 + t^2 * P2
              // For Yongmaru: P0=(20, 40), P1=(600, 85), P2=(1180, 40)
              const t = (xStart - 20) / 1160;
              const yCurveVal = (1 - t) * (1 - t) * 40 + 2 * (1 - t) * t * 85 + t * t * 40;
              
              return (
                <g key={i}>
                  {/* Upward curved tile (Giwa shape) */}
                  <path
                    d={`M ${xStart} ${yCurveVal} Q ${xStart + 14} ${yCurveVal - 18} ${xStart + 28} ${yCurveVal}`}
                    stroke="#9d4edd"
                    strokeWidth="3.5"
                    fill="none"
                    filter="url(#neonGlow)"
                  />
                  {/* Decorative neon dot at each tile end (Su-maksae) */}
                  <circle
                    cx={xStart + 14}
                    cy={yCurveVal - 14}
                    r="4.5"
                    fill="#39ff14"
                    filter="url(#neonGlow)"
                  />
                </g>
              );
            })}

            {/* Detailed end-pieces (Chupnyeo) curved high upwards */}
            <path
              d="M 20 40 C 15 35, 5 15, 12 5 C 18 10, 18 35, 20 40 Z"
              fill="#ff007f"
              filter="url(#neonGlow)"
            />
            <path
              d="M 1180 40 C 1185 35, 1195 15, 1188 5 C 1182 10, 1182 35, 1180 40 Z"
              fill="#ff007f"
              filter="url(#neonGlow)"
            />
          </svg>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full pl-8 pr-8 md:pl-16 md:pr-16 pb-12 z-30 flex flex-col">
        {children}
      </main>

      {/* Ambient Outer Shadow for Depth */}
      <div className="absolute inset-0 pointer-events-none border-[8px] md:border-[16px] border-transparent shadow-[inset_0_0_60px_rgba(0,0,0,0.85)] z-10" />
    </div>
  );
}
