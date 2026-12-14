import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Flame, Zap, Trophy, ArrowRight } from "lucide-react";
import Logo from "./Logo";

export default function Navbar({ progress, levelInfo, variant = "app" }) {
  const location = useLocation();
  const isLanding = variant === "landing";

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="hover:opacity-90 transition">
          <Logo size="md" />
        </Link>

        {isLanding ? (
          <>
            <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#263449]">
              <a href="#features" className="hover:text-[#16A36A] transition">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-[#16A36A] transition">
                How It Works
              </a>
              <a href="#curriculum" className="hover:text-[#16A36A] transition">
                Curriculum
              </a>
            </nav>
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                className="duolingo-btn inline-flex items-center gap-2 bg-[#16A36A] hover:bg-[#128556] text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-button"
              >
                Start Learning
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2.5 sm:gap-4">
            <div className="flex items-center gap-1.5 bg-[#FFF7E0] border border-[#FFC857]/50 text-[#172B4D] px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-400" />
              <span>{progress.streak}</span>
              <span className="hidden sm:inline text-[#263449]/70 font-semibold">day</span>
            </div>

            <div className="flex items-center gap-1.5 bg-[#E5F5EC] border border-[#16A36A]/25 text-[#16A36A] px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold">
              <Zap className="w-4 h-4 fill-[#16A36A]" />
              <span>{progress.xp} XP</span>
            </div>

            <Link
              to="/achievements"
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                location.pathname === "/achievements"
                  ? "bg-[#172B4D] text-white border-[#172B4D]"
                  : "bg-slate-50 text-[#172B4D] border-slate-200 hover:border-[#16A36A]"
              }`}
            >
              <Trophy className="w-3.5 h-3.5 text-[#FFC857]" />
              <span>Lvl {levelInfo.level}</span>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
