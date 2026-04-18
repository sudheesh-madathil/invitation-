import React, { useState } from "react";

export default function ConfirmPage({ next }) {
  const [members, setMembers] = useState(1);

  const increment = () => setMembers((prev) => (prev < 10 ? prev + 1 : prev));
  const decrement = () => setMembers((prev) => (prev > 1 ? prev - 1 : prev));

  const handleSubmit = () => {
    // Save if needed
    localStorage.setItem("guest_count", members);
    next && next();
  };

  return (
    <div className="confirm-wrapper">
      
      {/* CARD */}
      <div className="premium-card">
        
        <h2 className="gold-text small-title">
          RSVP Details
        </h2>

        <h1 className="main-title">
          Wonderful!
        </h1>
        
        <p className="sub-text">
          How many family members will attend?
        </p>

        {/* COUNTER */}
        <div className="counter-wrapper">
          <button onClick={decrement} className="circle-btn">−</button>

          <div className="count-display">
            <span className="count-number">{members}</span>
            <span className="count-label">
              {members === 1 ? "Guest" : "Guests"}
            </span>
          </div>

          <button onClick={increment} className="circle-btn">+</button>
        </div>

        {/* BUTTON */}
        <button onClick={handleSubmit} className="confirm-btn">
          Confirm Attendance
        </button>

      </div>

      {/* STYLES */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Montserrat:wght@200;400;600&family=Great+Vibes&display=swap');

        .confirm-wrapper {
          min-height: 100vh;
          background: #050505;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          color: #d4af37;
          font-family: 'Montserrat', sans-serif;
        }

  .premium-card {
  width: 100%;
  max-width: 450px;
  min-height: 100vh; /* ✅ use min-height instead of height */
  
  display: flex;
  flex-direction: column;
  justify-content: center; /* center content vertically */

  background: linear-gradient(145deg, #0f172a 0%, #020617 100%);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 2px;
  padding: 40px 25px;
  text-align: center;
  box-shadow: 0 30px 60px rgba(0,0,0,0.8);
}
        .gold-text {
          font-family: 'Cinzel', serif;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: #d4af37;
        }

        .small-title {
          font-size: 10px;
          margin-bottom: 20px;
        }

        .main-title {
          font-family: 'Cinzel', serif;
          font-size: 26px;
          color: white;
          margin-bottom: 10px;
        }

        .sub-text {
          font-size: 11px;
          color: rgba(255,255,255,0.6);
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 30px;
        }

        .counter-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 30px;
          margin-bottom: 40px;
        }

        .circle-btn {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 1px solid #d4af37;
          color: #d4af37;
          font-size: 22px;
          background: transparent;
          cursor: pointer;
          transition: 0.3s;
        }

        .circle-btn:hover {
          background: #d4af37;
          color: black;
        }

        .count-display {
          text-align: center;
          min-width: 70px;
        }

        .count-number {
          font-size: 48px;
          font-weight: 200;
          color: white;
        }

        .count-label {
          display: block;
          font-size: 10px;
          margin-top: 5px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #d4af37;
        }

        .confirm-btn {
          width: 100%;
          padding: 14px;
          border: 1px solid #d4af37;
          background: transparent;
          color: #d4af37;
          text-transform: uppercase;
          letter-spacing: 3px;
          font-size: 12px;
          cursor: pointer;
          transition: 0.3s;
          font-weight: 600;
        }

        .confirm-btn:hover {
          background: #d4af37;
          color: black;
        }

        .footer-text {
          margin-top: 20px;
          font-size: 10px;
          color: rgba(255,255,255,0.3);
          font-style: italic;
        }
      `}</style>
    </div>
  );
}