import React, { useEffect } from "react";

export default function LoadingPage({ next }) {
  useEffect(() => {
    const t = setTimeout(() => next(), 5500);
    return () => clearTimeout(t);
  }, [next]);

  return (
    <div className="loading-wrapper">
      
      {/* BACKGROUND */}
      <div className="bg-layer" />

      {/* HEART */}
      <div className="heart-container">
        <svg viewBox="0 0 200 200" className="premium-heart">
          <path
            d="M100 170 
               C20 110, 20 50, 60 40
               C85 35, 100 55, 100 55
               C100 55, 115 35, 140 40
               C180 50, 180 110, 100 170 Z"
            fill="none"
            stroke="url(#goldGrad)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c5a059" />
              <stop offset="50%" stopColor="#f7e7ce" />
              <stop offset="100%" stopColor="#b8860b" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* TEXT */}
      <div className="text-block">
        <h1 className="title">
          Subisha <span>&</span> Jithin
        </h1>

        <div className="divider" />

        <p className="subtitle">
          The Celebration is loading
        </p>
      </div>

      {/* PROGRESS */}
      <div className="progress-wrapper">
        <div className="progress-fill" />
      </div>

      {/* STYLES */}
      <style jsx>{`
        .loading-wrapper {
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #0a0a0a;
          color: #d4af37;
          position: relative;
          overflow: hidden;
          padding: 20px;
        }

        .bg-layer {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, #1a1a1a, #0a0a0a, #050505);
          opacity: 0.5;
        }

        /* HEART */
        .heart-container {
          width: clamp(90px, 20vw, 140px);
          margin-bottom: clamp(20px, 5vh, 40px);
          z-index: 2;
        }

        .premium-heart {
          width: 100%;
          height: auto;
        }

        .premium-heart path {
          stroke-dasharray: 600;
          stroke-dashoffset: 600;
          animation: drawPath 3s ease-out forwards, softPulse 4s infinite ease-in-out;
        }

        /* TEXT */
        .text-block {
          text-align: center;
          z-index: 2;
        }

        .title {
          font-size: clamp(20px, 5vw, 36px);
          letter-spacing: clamp(2px, 0.6vw, 6px);
          text-transform: uppercase;
          font-weight: 300;
          margin-bottom: 12px;
        }

        .title span {
          font-size: clamp(10px, 2vw, 14px);
          opacity: 0.5;
          margin: 0 6px;
        }

        .divider {
          width: 0;
          height: 1px;
          margin: 10px auto 16px;
          background: linear-gradient(to right, transparent, #d4af37, transparent);
          animation: grow 2.5s ease-out forwards;
        }

        .subtitle {
          font-size: clamp(9px, 2vw, 11px);
          letter-spacing: clamp(3px, 1vw, 6px);
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          opacity: 0;
          animation: fadeIn 2s ease forwards;
          animation-delay: 1.2s;
        }

        /* PROGRESS */
        .progress-wrapper {
          position: absolute;
          bottom: clamp(30px, 8vh, 80px);
          width: clamp(120px, 40vw, 220px);
          height: 1px;
          background: rgba(255,255,255,0.1);
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: #d4af37;
          width: 0%;
          animation: loadProgress 4s linear forwards;
        }

        /* ANIMATIONS */
        @keyframes drawPath {
          to { stroke-dashoffset: 0; }
        }

        @keyframes softPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.05); opacity: 1; }
        }

        @keyframes grow {
          to { width: 60px; }
        }

        @keyframes fadeIn {
          to { opacity: 1; }
        }

        @keyframes loadProgress {
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}