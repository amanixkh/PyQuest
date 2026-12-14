import React, { useEffect, useState } from "react";
import { Zap } from "lucide-react";

export default function XPCard({ xp = 0, subtitle = "Total XP Earned" }) {
  const [displayXP, setDisplayXP] = useState(xp);

  useEffect(() => {
    let start = displayXP;
    if (start === xp) return;
    const diff = xp - start;
    const steps = 12;
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      setDisplayXP(Math.round(start + (diff * step) / steps));
      if (step >= steps) clearInterval(timer);
    }, 25);
    return () => clearInterval(timer);
  }, [xp]);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-card border border-slate-100 hover:-translate-y-0.5 transition-all">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#263449]/60">
          {subtitle}
        </span>
        <div className="w-10 h-10 rounded-xl bg-[#E5F5EC] flex items-center justify-center">
          <Zap className="w-5 h-5 text-[#16A36A] fill-[#16A36A]" />
        </div>
      </div>
      <p className="text-3xl font-extrabold text-[#172B4D]">{displayXP} XP</p>
      <p className="text-xs text-[#16A36A] font-semibold mt-1">+10 XP per correct answer</p>
    </div>
  );
}
