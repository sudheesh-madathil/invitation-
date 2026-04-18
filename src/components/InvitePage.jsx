import React, { useState, useEffect} from "react";

const STORAGE_KEY = "subisha_jithin_rsvp_final";
const VOTED_KEY = "subisha_jithin_voted_final";
const EVENT_DATE = new Date("April 25, 2026 18:00:00").getTime();

// Particle effect for celebration
function Sparkle({ x, y, size, delay }) {
  return (
    <div
      className="sparkle"
      style={{
        left: x + "%",
        top: y + "%",
        width: size + "px",
        height: size + "px",
        animationDelay: delay + "s",
      }}
    />
  );
}

export default function InvitePage({ onYes }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [rsvpStatus, setRsvpStatus] = useState(null); // 'yes', 'no', or null
  const [guestCount, setGuestCount] = useState(124); // Mock initial count
  const [particles, setParticles] = useState([]);

  function calculateTimeLeft() {
    const now = new Date().getTime();
    const difference = EVENT_DATE - now;
    if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    // const savedStatus = localStorage.getItem(VOTED_KEY);
    // if (savedStatus) setRsvpStatus(savedStatus);
    return () => clearInterval(timer);
  }, []);

  const handleRSVP = (status) => {
    setRsvpStatus(status);
    localStorage.setItem(VOTED_KEY, status);
    if (status === "yes") {
      setGuestCount((prev) => prev + 1);
      triggerCelebration();
    }
  };

  const triggerCelebration = () => {
    const generated = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 2,
    }));
    setParticles(generated);
    setTimeout(() => setParticles([]), 3000);
  };

  return (
    <div className="invite-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Montserrat:wght@200;400;600&family=Great+Vibes&display=swap');

   
        .invite-wrapper {
          height: 100dvh;
          display: flex;
          justify-content: center;
          background: #050505;
          color: #d4af37;
          overflow: hidden;
        }

        .premium-card {
          width: 100%;
          max-width: 450px;
          background: linear-gradient(145deg, #0f172a 0%, #020617 100%);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 2px; /* Classic sharp luxury look */
          padding: 40px 25px;
          text-align: center;
          position: relative;
          box-shadow: 0 30px 60px rgba(0,0,0,0.8);
        }

        .gold-text {
          font-family: 'Cinzel', serif;
          letter-spacing: 4px;
          text-transform: uppercase;
        }

        .names {
          font-family: 'Great Vibes', cursive;
          font-size: clamp(40px, 8vw, 55px);
          background: linear-gradient(to right, #bf953f, #fcf6ba, #b38728, #fbf5b7, #aa771c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: 20px 0;
        }

        /* Countdown Styles */
        .countdown-container {
          display: flex;
          justify-content: space-between;
          margin: 30px 0;
          padding: 15px;
          border-top: 1px solid rgba(212, 175, 55, 0.1);
          border-bottom: 1px solid rgba(212, 175, 55, 0.1);
        }

        .count-item { flex: 1; }
        .count-val { font-size: 24px; font-weight: 200; display: block; }
        .count-label { font-size: 9px; text-transform: uppercase; letter-spacing: 2px; opacity: 0.6; }

        /* RSVP Buttons */
        .rsvp-section { margin-top: 35px; }
        .btn-group { display: flex; gap: 15px; justify-content: center; margin-top: 20px; }
        
        .rsvp-btn {
          padding: 12px 30px;
          border: 1px solid #d4af37;
          background: transparent;
          color: #d4af37;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 11px;
          cursor: pointer;
          transition: 0.4s;
        }

        .rsvp-btn:hover:not(:disabled) { background: #d4af37; color: #000; }
        .rsvp-btn.active { background: #d4af37; color: #000; }
        .rsvp-btn:disabled { opacity: 0.5; cursor: default; }

        .sparkle {
          position: fixed;
          background: #fcf6ba;
          border-radius: 50%;
          pointer-events: none;
          z-index: 100;
          animation: sparkleAnim 2s linear forwards;
        }

        @keyframes sparkleAnim {
          0% { transform: scale(0) translateY(0); opacity: 1; }
          100% { transform: scale(1) translateY(-100px); opacity: 0; }
        }

        .details-grid {
          font-size: 12px;
          margin: 20px 0;
          line-height: 2;
        }
      `}</style>

      {particles.map((p) => <Sparkle key={p.id} {...p} />)}

      <div className="premium-card">
        <p className="gold-text" style={{ fontSize: '10px' }}>Save The Date</p>
        
        <h2 className="gold-text" style={{ fontSize: '18px', marginTop: '10px' }}>
          Engagement Ceremony
        </h2>

        <div className="names">Subisha & Jithin</div>

        <div className="details-grid">
          <p className="gold-text" style={{ color: '#fff' }}>Saturday, April 25, 2026</p>
          <p>6:00 PM ONWARDS</p>
          <p style={{ opacity: 0.7 }}>GRAND BANQUET HALL, KERALA</p>
        </div>

        {/* COUNTDOWN TIMER */}
        <div className="countdown-container">
          <div className="count-item">
            <span className="count-val">{timeLeft.days}</span>
            <span className="count-label">Days</span>
          </div>
          <div className="count-item">
            <span className="count-val">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="count-label">Hrs</span>
          </div>
          <div className="count-item">
            <span className="count-val">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="count-label">Min</span>
          </div>
          <div className="count-item">
            <span className="count-val">{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="count-label">Sec</span>
          </div>
        </div>

        {/* RSVP QUESTION */}
        <div className="rsvp-section">
          <p className="gold-text" style={{ fontSize: '12px' }}>
            {rsvpStatus ? "Thank you for responding!" : "Will you attend the function?"}
          </p>
          
          <div className="btn-group">
         <button 
  className={`rsvp-btn ${rsvpStatus === 'yes' ? 'active' : ''}`}
  onClick={() => {
    handleRSVP("yes");
    onYes && onYes();
  }}
  disabled={rsvpStatus !== null}
>
  Yes
</button>
            <button 
              className={`rsvp-btn ${rsvpStatus === 'no' ? 'active' : ''}`}
              onClick={() => handleRSVP('no')}
              disabled={rsvpStatus !== null}
            >
              No
            </button>
          </div>

          {rsvpStatus === 'yes' && (
            <p style={{ fontSize: '11px', marginTop: '20px', color: '#fff', fontStyle: 'italic' }}>
              We can't wait to see you! 🎉
            </p>
          )}
        </div>

        <div style={{ marginTop: '40px', fontSize: '10px', opacity: 0.5 }}>
          JOINED BY {guestCount} OTHER GUESTS
        </div>
      </div>
    </div>
  );
}