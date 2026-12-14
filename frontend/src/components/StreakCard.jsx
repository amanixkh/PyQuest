import React from "react";
import { Flame } from "lucide-react";

export default function StreakCard({ streak = 0 }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-card border border-slate-100 hover:-translate-y-0.5 transition-all">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#263449]/60">
          Learning Streak
        </span>
        <div className="w-10 h-10 rounded-xl bg-[#FFF7E0] flex items-center justify-center">
          <Flame className="w-5 h-5 text-orange-500 fill-orange-400" />
        </div>
      </div>
      <p className="text-3xl font-extrabold text-[#172B4D]">
        {streak} {streak === 1 ? "Day" : "Days"}
      </p>
      <p className="text-xs text-[#263449]/65 font-medium mt-1">
        {streak > 0 ? "Keep practicing daily!" : "Complete a lesson to start!"}
      </p>
    </div>
  );
}
