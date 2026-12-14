import React from "react";
import {
  Sparkles,
  Terminal,
  Zap,
  Flame,
  Repeat,
  Code2,
  Trophy,
  Lock,
  CheckCircle2,
} from "lucide-react";

const ICON_MAP = {
  Sparkles,
  Terminal,
  Zap,
  Flame,
  Repeat,
  Code2,
  Trophy,
};

export default function AchievementBadge({ achievement, unlocked }) {
  const Icon = ICON_MAP[achievement.icon] || Trophy;

  return (
    <div
      className={`rounded-2xl p-5 border-2 transition-all ${
        unlocked
          ? "bg-white border-[#16A36A]/30 shadow-card hover:-translate-y-0.5"
          : "bg-slate-50/80 border-slate-200/80 opacity-75"
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
            unlocked ? "bg-[#FFF7E0] text-[#172B4D] ring-2 ring-[#FFC857]" : "bg-slate-200 text-slate-500"
          }`}
        >
          <Icon className={`w-6 h-6 ${unlocked ? "text-[#16A36A]" : "text-slate-400"}`} />
        </div>

        {unlocked ? (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#16A36A] bg-[#E5F5EC] px-2.5 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Unlocked
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 bg-slate-200/70 px-2.5 py-1 rounded-full">
            <Lock className="w-3 h-3" />
            Locked
          </span>
        )}
      </div>

      <h3 className="font-bold text-base text-[#172B4D]">{achievement.title}</h3>
      <p className="text-sm text-[#263449]/75 mt-1 leading-relaxed">{achievement.description}</p>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="font-semibold text-[#263449]/55">Condition</span>
        <span className="font-bold text-[#172B4D]">{achievement.condition}</span>
      </div>
    </div>
  );
}
