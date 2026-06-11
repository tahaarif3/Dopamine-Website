"use client";

import React, { useState } from "react";
import HanokFrame from "@/components/HanokFrame";
import Header from "@/components/Header";
import JadeOrbZone from "@/components/JadeOrbZone";
import InkwellForm from "@/components/InkwellForm";
import VentFeed, { Vent } from "@/components/VentFeed";

const INITIAL_VENTS: Vent[] = [
  {
    id: "seed-1",
    text: "캘큘러스 때문에 머리 터질 것 같아",
    timestamp: "16:42:05",
    holoClass: "holo-note-1",
    rotate: -2.5,
    sticker: "🤯",
  },
  {
    id: "seed-2",
    text: "또 야근이다... 도망치고 싶어",
    timestamp: "16:15:32",
    holoClass: "holo-note-2",
    rotate: 3.1,
    sticker: "😭",
  },
  {
    id: "seed-3",
    text: "교수님 피드백 진짜 무섭다ㅠㅠ",
    timestamp: "15:44:10",
    holoClass: "holo-note-3",
    rotate: -1.8,
    sticker: "😡",
  },
  {
    id: "seed-4",
    text: "내일 면접 합격 기원!",
    timestamp: "14:02:18",
    holoClass: "holo-note-4",
    rotate: 2.4,
    sticker: "😤",
  },
];

const STICKERS = ["😭", "😡", "😵", "😤", "💀", "🤯", "🤬", "🫠", "💩", "🤡"];
const HOLO_CLASSES = ["holo-note-1", "holo-note-2", "holo-note-3", "holo-note-4"];

export default function Home() {
  const [totalVents, setTotalVents] = useState(1374);
  const [vents, setVents] = useState<Vent[]>(INITIAL_VENTS);

  // Triggered when striking the Jade Orb
  const handleStrikeVent = () => {
    setTotalVents((prev) => prev + 1);
  };

  // Triggered when submitting a text vent
  const handleNewTextVent = (text: string) => {
    const now = new Date();
    const formattedTime = now.toTimeString().split(" ")[0]; // "HH:MM:SS"
    
    // Stable random assignments so values don't regenerate during re-renders
    const randomRotate = -4 + Math.random() * 8; // between -4 and +4
    const randomHoloClass = HOLO_CLASSES[Math.floor(Math.random() * HOLO_CLASSES.length)];
    const randomSticker = STICKERS[Math.floor(Math.random() * STICKERS.length)];

    const newVent: Vent = {
      id: `vent-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text,
      timestamp: formattedTime,
      holoClass: randomHoloClass,
      rotate: randomRotate,
      sticker: randomSticker,
    };

    setVents((prev) => [newVent, ...prev]);
    setTotalVents((prev) => prev + 1);
  };

  return (
    <HanokFrame>
      {/* Top Banner and Scoreboard */}
      <Header totalVents={totalVents} />

      {/* Split Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4 items-start w-full max-w-7xl mx-auto flex-1">
        
        {/* Left Column: The Action Zone (5/12 width on desktop) */}
        <div className="lg:col-span-5 flex flex-col gap-6 w-full">
          
          {/* Traditional Scholar's Desk Setup container (사랑방 서랍/책상 테마) */}
          <div className="flex flex-col gap-6 p-6 border-2 border-amber-900/30 bg-[#2d1a3c]/35 rounded-3xl relative shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(157,78,221,0.1)] overflow-hidden">
            
            {/* Traditional Korean Windows Lattice Pattern overlay */}
            <div className="absolute top-3 right-3 opacity-15 pointer-events-none select-none z-0">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="80" height="80" stroke="#ff007f" strokeWidth="2" />
                <line x1="40" y1="0" x2="40" y2="80" stroke="#ff007f" strokeWidth="2" />
                <line x1="0" y1="40" x2="80" y2="40" stroke="#ff007f" strokeWidth="2" />
                <line x1="20" y1="0" x2="20" y2="80" stroke="#ff007f" strokeWidth="1.5" />
                <line x1="60" y1="0" x2="60" y2="80" stroke="#ff007f" strokeWidth="1.5" />
                <line x1="0" y1="20" x2="80" y2="20" stroke="#ff007f" strokeWidth="1.5" />
                <line x1="0" y1="60" x2="80" y2="60" stroke="#ff007f" strokeWidth="1.5" />
              </svg>
            </div>

            {/* Glowing Traditional Desk Title */}
            <div className="relative z-10 select-none">
              <h3 className="font-traditional text-xl font-black text-cyber-gold glow-gold-text tracking-widest uppercase">
                선비의 책상 (Scholar's Desk)
              </h3>
              <p className="text-[10px] md:text-xs text-cyber-cyan glow-cyan-text font-semibold uppercase mt-0.5 tracking-wider">
                Action & Writing Chamber
              </p>
            </div>

            {/* The Stress Breaker Jade Orb */}
            <div className="relative z-10">
              <JadeOrbZone onVent={handleStrikeVent} />
            </div>

            {/* The Inkstone / Scroll Form */}
            <div className="relative z-10">
              <InkwellForm onSubmitVent={handleNewTextVent} />
            </div>
          </div>
        </div>

        {/* Right Column: Live Bulletin Feed (7/12 width on desktop) */}
        <div className="lg:col-span-7 h-full w-full">
          <VentFeed vents={vents} />
        </div>
      </div>
    </HanokFrame>
  );
}
