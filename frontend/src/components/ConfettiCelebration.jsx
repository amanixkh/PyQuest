import React from "react";

const COLORS = ["#16A36A", "#FFC857", "#38BDF8", "#F472B6", "#A78BFA"];

export default function ConfettiCelebration({ active }) {
  if (!active) return null;

  const pieces = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    left: `${(i * 2.8) % 100}%`,
    delay: `${(i % 7) * 0.12}s`,
    color: COLORS[i % COLORS.length],
    size: i % 2 === 0 ? "w-2.5 h-2.5" : "w-2 h-3.5",
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`absolute top-0 rounded-sm ${p.size} animate-confetti`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            backgroundColor: p.color,
          }}
        />
      ))}
    </div>
  );
}
