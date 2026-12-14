import React, { useState } from "react";
import Mascot, { MASCOT_STATES } from "./Mascot";

const DESCRIPTIONS = {
  idle: "Breathing, blinking and relaxing.",
  greeting: "Waves hello and welcomes you.",
  happy: "Jumps with excitement.",
  correct: "Thumbs-up for a right answer!",
  wrong: "Confused, but encouraging.",
  thinking: "Looks up and touches her chin.",
  learning: "Reads a Python book.",
  celebrating: "Cheers when a lesson is done.",
  levelup: "Special effects for a new level.",
  sleeping: "Takes a quiet nap.",
  pointing: "Points to what to do next.",
  encouraging: "Waves and cheers you on.",
};

// Interactive gallery: pick a state to see Pip perform it.
export default function MascotShowcase() {
  const [state, setState] = useState("greeting");

  return (
    <div className="grid lg:grid-cols-5 gap-8 items-center">
      <div className="lg:col-span-2 bg-gradient-to-b from-[#E5F5EC] to-white rounded-3xl border border-slate-200/80 shadow-soft p-6 flex flex-col items-center">
        <div className="h-64 flex items-end">
          <Mascot state={state} size={210} />
        </div>
        <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#16A36A]">{state}</p>
        <p className="text-sm text-[#263449]/75 text-center">{DESCRIPTIONS[state]}</p>
      </div>

      <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {MASCOT_STATES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setState(s)}
            className={`px-4 py-3 rounded-2xl text-sm font-bold border-2 capitalize transition text-left ${
              state === s
                ? "bg-[#16A36A] text-white border-[#128556] shadow-button"
                : "bg-white text-[#172B4D] border-slate-200 hover:border-[#16A36A]"
            }`}
          >
            {s === "levelup" ? "Level up" : s}
          </button>
        ))}
      </div>
    </div>
  );
}
