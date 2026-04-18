import React from "react";

export default function FlowerParticle({ x, y, emoji, delay, size }) {
  return (
    <div
      className="fixed z-[9999] pointer-events-none animate-bloom"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        fontSize: `${size}px`,
        animationDelay: `${delay}s`,
      }}
    >
      {emoji}
    </div>
  );
}