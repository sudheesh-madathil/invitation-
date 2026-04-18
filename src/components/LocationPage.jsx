import React from "react";

export default function LocationPage() {
  return (
    <div className="location-wrapper">
      
      <div className="bg-glow" />

      <div className="premium-card">
        
        {/* TOP */}
        <div className="top">
          <div className="ornament">
            <svg viewBox="0 0 100 20">
              <path d="M0 10 Q25 0 50 10 T100 10" stroke="#d4af37" strokeWidth="1"/>
            </svg>
          </div>

          <h1 className="title">We can't wait...</h1>
          <p className="subtitle">To celebrate with you</p>

          <div className="venue">
            <h2>Grand Banquet Hall</h2>
            <p>Nilambur, Kerala, India</p>
          </div>
        </div>

        {/* CENTER */}
        <div className="center">
          <a
            href="https://maps.app.goo.gl/RVAwabegMZx8AMZi6"
            target="_blank"
            rel="noopener noreferrer"
            className="map-btn"
          >
             Find the Way
          </a>
        </div>

        {/* BOTTOM */}
        <div className="bottom">
          <p className="footer">
            With Love,<br />
            <span>Subisha & Jithin</span>
          </p>

          <div className="ornament">
            <svg viewBox="0 0 100 20">
              <path d="M0 10 Q25 20 50 10 T100 10" stroke="#d4af37" strokeWidth="1"/>
            </svg>
          </div>
        </div>

      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Montserrat:wght@200;400;600&family=Great+Vibes&display=swap');

        .location-wrapper {
          height: 100dvh; /* full screen */
          width: 100%;
          background: #050505;
          position: relative;
          overflow: hidden;
          display: flex;
          justify-content: center;
        }

        .bg-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, #1a1a1a, #050505, #000);
          opacity: 0.6;
        }

        .premium-card {
          height: 100dvh; /* 🔥 FULL HEIGHT */
          width: 100%;
          max-width: 450px;

          display: flex;
          flex-direction: column;
          justify-content: space-between;

          padding: 40px 25px;

          background: linear-gradient(145deg, #0f172a 0%, #020617 100%);
          border-left: 1px solid rgba(212, 175, 55, 0.2);
          border-right: 1px solid rgba(212, 175, 55, 0.2);
          box-shadow: 0 30px 60px rgba(0,0,0,0.8);

          text-align: center;
          color: #d4af37;
          font-family: 'Montserrat', sans-serif;
          z-index: 10;
        }

        .top, .center, .bottom {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .title {
          font-family: 'Great Vibes', cursive;
          font-size: 32px;
          color: white;
          margin: 10px 0;
        }

        .subtitle {
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .venue h2 {
          font-family: 'Cinzel', serif;
          font-size: 14px;
          color: white;
        }

        .venue p {
          font-size: 12px;
          color: rgba(255,255,255,0.5);
        }

        .map-btn {
          width: 100%;
          padding: 14px;
          border: 1px solid #d4af37;
          color: #d4af37;
          text-transform: uppercase;
          letter-spacing: 3px;
          font-size: 11px;
          text-decoration: none;
          transition: 0.3s;
        }

        .map-btn:hover {
          background: #d4af37;
          color: black;
        }

        .footer {
          font-size: 10px;
          color: rgba(255,255,255,0.3);
          text-transform: uppercase;
        }

        .footer span {
          display: block;
          margin-top: 5px;
          color: rgba(255,255,255,0.6);
        }

        .ornament {
          margin: 15px 0;
          opacity: 0.4;
          width: 60px;
        }
      `}</style>
    </div>
  );
}