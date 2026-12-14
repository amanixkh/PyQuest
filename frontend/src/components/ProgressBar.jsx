import React from "react";

export default function ProgressBar({
  value = 0,
  max = 100,
  color = "bg-[#16A36A]",
  trackColor = "bg-[#E5F5EC]",
  height = "h-3",
  showPercent = false,
}) {
  const percent = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;

  return (
    <div className="w-full flex items-center gap-3">
      <div className={`w-full ${trackColor} rounded-full ${height} overflow-hidden`}>
        <div
          className={`${color} ${height} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percent}%` }}
        />
      </div>
      {showPercent && (
        <span className="text-xs font-bold text-[#172B4D] min-w-[36px] text-right">
          {percent}%
        </span>
      )}
    </div>
  );
}
