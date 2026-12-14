import React from "react";
import { Link } from "react-router-dom";
import { Check, Lock, Play, Star } from "lucide-react";

export default function LessonCard({ lesson, status, align = "center" }) {
  const isCompleted = status === "completed";
  const isUnlocked = status === "unlocked";
  const isLocked = status === "locked";

  const alignClass =
    align === "left"
      ? "md:-translate-x-10"
      : align === "right"
      ? "md:translate-x-10"
      : "";

  return (
    <div className={`flex flex-col items-center ${alignClass} transition-transform`}>
      {isLocked ? (
        <div
          className="w-20 h-20 rounded-full bg-slate-200 border-4 border-slate-300 flex items-center justify-center text-slate-400 cursor-not-allowed shadow-inner"
          title="Complete the previous lesson to unlock"
        >
          <Lock className="w-7 h-7" />
        </div>
      ) : (
        <Link
          to={`/lesson/${lesson.id}`}
          className={`group relative w-20 h-20 rounded-full flex items-center justify-center border-4 transition-all duration-200 hover:scale-105 ${
            isCompleted
              ? "bg-[#FFC857] border-[#E0A830] text-[#172B4D] shadow-buttonYellow"
              : "bg-[#16A36A] border-[#128556] text-white shadow-button ring-8 ring-[#16A36A]/15"
          }`}
        >
          {isCompleted ? (
            <Check className="w-8 h-8 stroke-[3]" />
          ) : (
            <Play className="w-8 h-8 fill-white ml-0.5" />
          )}

          {isUnlocked && (
            <span className="absolute -top-3 bg-[#172B4D] text-[#FFC857] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow">
              Start
            </span>
          )}
        </Link>
      )}

      <div
        className={`mt-3 w-64 rounded-2xl p-3.5 text-center border transition ${
          isLocked
            ? "bg-slate-50 border-slate-200/80 text-slate-400"
            : isCompleted
            ? "bg-white border-[#FFC857]/60 shadow-card"
            : "bg-white border-[#16A36A]/40 shadow-soft"
        }`}
      >
        <div className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-wider mb-1">
          <span className={isLocked ? "text-slate-400" : "text-[#16A36A]"}>
            Lesson {lesson.number}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-0.5 text-[#172B4D]/70">
            <Star className="w-3 h-3 text-[#FFC857] fill-[#FFC857]" />+{lesson.xpReward} XP
          </span>
        </div>
        <h4 className={`font-bold text-sm ${isLocked ? "text-slate-400" : "text-[#172B4D]"}`}>
          {lesson.title}
        </h4>
        <p className={`text-xs mt-1 line-clamp-2 ${isLocked ? "text-slate-400" : "text-[#263449]/70"}`}>
          {lesson.description}
        </p>
      </div>
    </div>
  );
}
