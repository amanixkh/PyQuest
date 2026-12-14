import React from "react";
import Mascot from "./Mascot";
import ConfettiCelebration from "./ConfettiCelebration";

export default function LevelUpModal({ level, onClose }) {
  if (!level) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-[#172B4D]/70 backdrop-blur-sm flex items-center justify-center p-4">
      <ConfettiCelebration active />
      <div className="relative bg-white rounded-3xl shadow-soft max-w-sm w-full p-8 text-center animate-pop">
        <div className="flex justify-center -mt-2">
          <Mascot state="levelup" size={190} />
        </div>
        <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-[#FFF7E0] text-[#172B4D] border border-[#FFC857] px-3 py-1 rounded-full">
          Level Up!
        </span>
        <h2 className="text-3xl font-extrabold text-[#172B4D] mt-3">Level {level.level}</h2>
        <p className="text-lg font-bold text-[#16A36A]">{level.title}</p>
        <p className="text-sm text-[#263449]/75 mt-2">
          Amazing! You just reached a new level. Keep going, Python Champion is waiting!
        </p>
        <button
          type="button"
          onClick={onClose}
          className="duolingo-btn mt-6 w-full bg-[#16A36A] hover:bg-[#128556] text-white font-extrabold py-3.5 rounded-xl shadow-button"
        >
          Awesome!
        </button>
      </div>
    </div>
  );
}
