import React from "react";

export default function Logo({ size = "md", showTagline = false }) {
  const iconSize = size === "lg" ? "w-11 h-11" : size === "sm" ? "w-8 h-8" : "w-9 h-9";
  const textSize = size === "lg" ? "text-2xl" : size === "sm" ? "text-lg" : "text-xl";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} rounded-xl bg-[#16A36A] flex items-center justify-center shadow-sm relative overflow-hidden`}
      >
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M11 10C11 7.79086 12.7909 6 15 6H21C23.2091 6 25 7.79086 25 10V15H16C13.2386 15 11 17.2386 11 20V10Z"
            fill="#FFFFFF"
          />
          <circle cx="15.5" cy="10.5" r="1.5" fill="#172B4D" />
          <path
            d="M25 26C25 28.2091 23.2091 30 21 30H15C12.7909 30 11 28.2091 11 26V21H20C22.7614 21 25 18.7614 25 16V26Z"
            fill="#FFC857"
          />
          <circle cx="20.5" cy="25.5" r="1.5" fill="#172B4D" />
        </svg>
      </div>
      <div className="leading-tight">
        <span className={`${textSize} font-extrabold tracking-tight text-[#172B4D]`}>
          Py<span className="text-[#16A36A]">Quest</span>
        </span>
        {showTagline && (
          <p className="text-[11px] font-medium text-[#263449]/70">Learn Python. Play. Level Up.</p>
        )}
      </div>
    </div>
  );
}
