import React from "react";
import Mascot from "./Mascot";

// Mascot with a speech bubble – used for greetings, tips and empty states.
export default function MascotMessage({ state = "idle", title, children, size = 96, tone = "light", className = "" }) {
  const bubble =
    tone === "dark"
      ? "bg-white/10 text-white border-white/20"
      : "bg-white text-[#263449] border-slate-200";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="shrink-0">
        <Mascot state={state} size={size} />
      </div>
      <div className={`relative rounded-2xl border px-4 py-3 text-sm shadow-card ${bubble}`}>
        <span
          className={`absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 border-l border-b ${
            tone === "dark" ? "bg-[#2a3f66] border-white/20" : "bg-white border-slate-200"
          }`}
        />
        {title && <p className="font-extrabold text-[#172B4D] mb-0.5">{title}</p>}
        <div className="leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
