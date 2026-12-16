import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Mascot from "./Mascot";

export function MascotStatus({ state, title, message }) {
  const isError = state === "wrong";
  return (
    <div
      className={
        isError
          ? "bg-rose-50 border-2 border-rose-200 rounded-3xl p-6 flex items-center gap-3 text-rose-800"
          : "bg-white rounded-3xl p-10 text-center shadow-card border border-slate-100 flex flex-col items-center"
      }
    >
      <Mascot state={state} size={isError ? 90 : 120} />
      {isError ? (
        <div>
          <h3 className="font-bold">{title}</h3>
          <p className="text-sm mt-1">{message}</p>
        </div>
      ) : (
        <p className="text-sm font-semibold text-[#263449]/70 mt-2">{message}</p>
      )}
    </div>
  );
}

export default function AppLayout({ progress, levelInfo, maxWidth = "max-w-5xl", animate = true, topSlot = null, children }) {
  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col">
      <Navbar progress={progress} levelInfo={levelInfo} />
      {topSlot}
      <div className="flex flex-1">
        <Sidebar levelInfo={levelInfo} />
        <main className={`flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 ${maxWidth} mx-auto w-full space-y-6 ${animate ? "animate-fadeSlideUp" : ""}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
