import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Map, Swords, Trophy, Sparkles } from "lucide-react";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/learn", label: "Learn Path", icon: Map },
  { to: "/quiz", label: "Quiz Arena", icon: Swords },
  { to: "/achievements", label: "Achievements", icon: Trophy },
];

export default function Sidebar({ levelInfo }) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white border-r border-slate-200/80 min-h-[calc(100vh-64px)] p-4 justify-between">
        <div className="space-y-2">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#263449]/50 mb-3">
            Navigation
          </p>
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  isActive
                    ? "bg-[#E5F5EC] text-[#16A36A] border-2 border-[#16A36A]/30 shadow-sm"
                    : "text-[#263449] hover:bg-slate-100/80 border-2 border-transparent"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>

        <div className="bg-[#172B4D] text-white rounded-2xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-[#FFC857] text-xs font-bold uppercase tracking-wide">
            <Sparkles className="w-4 h-4" />
            <span>Current Rank</span>
          </div>
          <p className="font-bold text-base">
            Level {levelInfo.level}: {levelInfo.title}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            Complete lessons and quizzes to earn XP and unlock new badges.
          </p>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-2 py-1.5 flex justify-around">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition ${
                isActive ? "text-[#16A36A] bg-[#E5F5EC]" : "text-[#263449]/70"
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
