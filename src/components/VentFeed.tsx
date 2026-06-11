"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pin, Calendar } from "lucide-react";

export interface Vent {
  id: string;
  text: string;
  timestamp: string;
  holoClass: string;
  rotate: number;
  sticker: string;
}

interface VentFeedProps {
  vents: Vent[];
}

export default function VentFeed({ vents }: VentFeedProps) {
  return (
    <div className="w-full flex flex-col h-full border-2 border-cyber-pink/40 bg-black/40 rounded-2xl relative shadow-[0_15px_30px_rgba(0,0,0,0.5)] overflow-hidden">
      
      {/* Board Header / Signpost */}
      <div className="w-full bg-gradient-to-r from-cyber-pink/20 via-black to-cyber-pink/20 py-4 px-6 border-b border-cyber-pink/30 flex items-center justify-between z-20 select-none">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyber-pink animate-ping" />
          <h2 className="font-traditional text-2xl font-bold tracking-widest text-cyber-pink glow-pink-text">
            실시간 분풀이 피드 (Live Feed)
          </h2>
        </div>
        <span className="text-[10px] md:text-xs font-digital font-bold text-cyber-cyan glow-cyan-text bg-cyber-cyan/10 px-2 py-0.5 rounded border border-cyber-cyan/30">
          ONLINE
        </span>
      </div>

      {/* Board Content (Bulletin Wall) */}
      <div className="flex-1 p-6 overflow-y-auto no-scrollbar relative min-h-[450px] max-h-[500px] md:max-h-[700px] bg-[radial-gradient(#1c1628_1px,transparent_1px)] bg-[size:16px_16px]">
        
        {/* Background traditional wood grid frames overlay */}
        <div className="absolute inset-0 border-[4px] border-double border-cyber-purple/20 pointer-events-none z-10" />

        <div className="relative z-20 flex flex-col gap-6">
          <AnimatePresence initial={false}>
            {vents.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20 flex flex-col items-center justify-center text-gray-500 font-traditional"
              >
                <Pin className="w-8 h-8 text-cyber-purple mb-2 animate-bounce" />
                <p className="text-lg">피드가 비어 있습니다.</p>
                <p className="text-xs mt-1 text-cyber-cyan/70">당신의 도파민을 빼앗는 스트레스를 털어놓으세요!</p>
              </motion.div>
            ) : (
              vents.map((vent) => (
                <motion.div
                  key={vent.id}
                  layout
                  initial={{ opacity: 0, y: -80, scale: 0.75, rotate: 0 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1, 
                    rotate: vent.rotate 
                  }}
                  exit={{ 
                    opacity: 0, 
                    scale: 0.6, 
                    y: 50,
                    transition: { duration: 0.3 } 
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 180, 
                    damping: 14,
                    layout: { type: "spring", stiffness: 220, damping: 20 }
                  }}
                  style={{ originX: 0.5, originY: 0.5 }}
                  className={`w-full relative p-5 rounded-lg transition-transform duration-200 hover:scale-[1.02] hover:z-30 cursor-pointer ${vent.holoClass}`}
                >
                  {/* Pushpin at the top center */}
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-red-600 drop-shadow-md select-none z-20">
                    <Pin className="w-5 h-5 fill-red-600 stroke-red-800 transform rotate-12" />
                  </div>

                  {/* Overlapping Webtoon Emoji Sticker */}
                  <div 
                    className="absolute -bottom-3 -right-2 w-10 h-10 rounded-full bg-white border-2 border-black flex items-center justify-center text-xl shadow-lg select-none z-20 transform rotate-[12deg] hover:scale-110 transition-transform"
                    style={{ WebkitTextStroke: "0px" }}
                  >
                    {vent.sticker}
                  </div>

                  {/* Sticky Note Content */}
                  <div className="text-gray-900 font-sans font-bold text-sm md:text-base leading-relaxed break-words pr-2">
                    "{vent.text}"
                  </div>

                  {/* Card Footer */}
                  <div className="mt-4 flex items-center justify-between text-[10px] md:text-xs text-gray-700/80 font-mono font-semibold select-none pt-2 border-t border-gray-900/10">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      익명 (Anonymous)
                    </span>
                    <span>{vent.timestamp}</span>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer Info Plaque */}
      <div className="w-full bg-black/60 border-t border-cyber-pink/20 py-2.5 px-4 text-center z-20">
        <p className="text-[10px] md:text-xs font-traditional text-cyber-gold glow-gold-text tracking-widest font-bold">
          밀어내고 털어내는 익명 도파민 소통 벽면
        </p>
      </div>
    </div>
  );
}
