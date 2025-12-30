import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const [pieces, setPieces] = useState([]);
  const [isBlasting, setIsBlasting] = useState(false);

  // 1. Continuous falling background
  useEffect(() => {
    const confettiColors = ['#E91E63', '#9C27B0', '#2196F3', '#4CAF50', '#FFEB3B', '#FF5722', '#FFFFFF'];
    const ambientCount = 60; 
    const newPieces = Array.from({ length: ambientCount }).map((_, i) => ({
      id: `ambient-${i}`,
      left: Math.random() * 100 + '%',
      delay: Math.random() * -20 + 's', // Random start positions
      duration: (Math.random() * 5 + 5) + 's',
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      size: Math.random() * 10 + 5 + 'px',
    }));
    setPieces(newPieces);
  }, []);

  // 2. The 3D Blast Logic
  const handleBlastNavigate = () => {
    if (isBlasting) return;
    setIsBlasting(true);

    const blastColors = ['#FFD700', '#FF007F', '#00FBFF', '#7B61FF', '#FFFFFF'];
    const blastCount = 200; // High density for screen coverage

    const blastPieces = Array.from({ length: blastCount }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 120 + 80; // Distance of blast
      return {
        id: `blast-${i}`,
        left: '50%',
        top: '50%',
        color: blastColors[Math.floor(Math.random() * blastColors.length)],
        size: Math.random() * 15 + 10 + 'px',
        tx: Math.cos(angle) * velocity + 'vw',
        ty: Math.sin(angle) * velocity + 'vh',
        tr: Math.random() * 1000 + 500 + 'deg', // Extra rotations
        delay: Math.random() * 0.1 + 's',
      };
    });

    setPieces(prev => [...prev, ...blastPieces]);

    // Navigate once the screen is visually "filled" with the blast
    setTimeout(() => {
      navigate('/about');
    }, 1200);
  };

  return (
    <div style={styles.container}>
      <div style={styles.confettiWrapper}>
        {pieces.map((p) => (
          <div
            key={p.id}
            style={{
              ...styles.confettiPiece,
              backgroundColor: p.color,
              width: p.size,
              height: p.size,
              left: p.left,
              top: p.top || '-10%',
              // Apply dynamic variables for the blast animation
              '--tx': p.tx || '0px',
              '--ty': p.ty || '0px',
              '--tr': p.tr || '0deg',
              animation: p.id.includes('blast') 
                ? `blast-anim 1.5s cubic-bezier(0.12, 0, 0.39, 0) ${p.delay} forwards`
                : `fall-3d ${p.duration} linear infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Main UI Layer */}
      <div style={{
        ...styles.content, 
        opacity: isBlasting ? 0 : 1, 
        transform: isBlasting ? 'scale(0.8) translateY(20px)' : 'scale(1) translateY(0)',
        transition: 'all 0.6s ease-in-out'
      }}>
        <p style={styles.dateText}>December 31, 2025</p>
        <h1 style={styles.headline}>
          LAST DAY OF <br />
          <span style={styles.yearText}>2025</span>
        </h1>

        <button 
          onClick={handleBlastNavigate}
          style={styles.staticButton}
        >
          Memories with TP<sup style={styles.superscript}>2</sup>K
        </button>
      </div>

      <style>
        {`
          /* Continuous 3D Falling */
          @keyframes fall-3d {
            0% { 
              transform: translateY(-10vh) rotateX(0deg) rotateY(0deg) rotateZ(0deg); 
            }
            100% { 
              transform: translateY(110vh) rotateX(720deg) rotateY(360deg) rotateZ(180deg); 
            }
          }

          /* Explosive 3D Blast */
          @keyframes blast-anim {
            0% { 
              transform: translate(-50%, -50%) scale(0) rotateX(0) rotateY(0); 
              opacity: 1; 
            }
            40% {
              opacity: 1;
            }
            100% { 
              transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(3) rotateX(var(--tr)) rotateY(var(--tr)); 
              opacity: 0;
            }
          }
        `}
      </style>
    </div>
  );
}

const styles = {
  container: {
    height: '100dvh', width: '100vw', backgroundColor: '#000',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#fff', fontFamily: 'system-ui, sans-serif',
    overflow: 'hidden', position: 'fixed', top: 0, left: 0,
  },
  confettiWrapper: {
    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
    pointerEvents: 'none', perspective: '1500px', // High perspective for deep 3D
  },
  confettiPiece: {
    position: 'absolute',
    borderRadius: '1px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
    backfaceVisibility: 'visible',
  },
  content: { textAlign: 'center', width: '90%', zIndex: 10 },
  dateText: { fontSize: '0.85rem', letterSpacing: '0.6em', color: '#888', marginBottom: '20px' },
  headline: { 
    fontSize: 'clamp(2.5rem, 12vw, 6rem)', fontWeight: '900', 
    lineHeight: '0.9', marginBottom: '50px', letterSpacing: '-0.05em' 
  },
  yearText: { color: '#fff', textShadow: '0 0 30px rgba(255,255,255,0.4)' },
  staticButton: {
    padding: '18px 45px', backgroundColor: '#fff', color: '#000',
    border: 'none', borderRadius: '50px', fontSize: '1rem', fontWeight: '800',
    textTransform: 'uppercase', cursor: 'pointer', transition: 'transform 0.2s',
    boxShadow: '0 0 20px rgba(255,255,255,0.1)'
  },
  superscript: { fontSize: '0.6em', position: 'relative', top: '-0.4em' }
};

export default Home;