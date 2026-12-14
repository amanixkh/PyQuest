import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200/80 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <Logo size="sm" showTagline />
        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#263449]/80">
          <Link to="/dashboard" className="hover:text-[#16A36A] transition">
            Dashboard
          </Link>
          <Link to="/learn" className="hover:text-[#16A36A] transition">
            Learning Path
          </Link>
          <Link to="/quiz" className="hover:text-[#16A36A] transition">
            Quiz Challenge
          </Link>
          <Link to="/achievements" className="hover:text-[#16A36A] transition">
            Achievements
          </Link>
        </div>
        <p className="text-xs text-[#263449]/60">
          © {new Date().getFullYear()} PyQuest • Progress saved locally in your browser.
        </p>
      </div>
    </footer>
  );
}
