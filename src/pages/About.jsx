import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const startDate = new Date('October 27, 2025 00:00:00');
    const timer = setInterval(() => {
      const now = new Date();
      const difference = now.getTime() - startDate.getTime();
      const absDiff = Math.abs(difference);
      setTimeElapsed({
        days: Math.floor(absDiff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((absDiff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((absDiff / (1000 * 60)) % 60),
        seconds: Math.floor((absDiff / 1000) % 60)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleStartTransition = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      navigate('/memories');
    }, 2400);
  };

  const handleMouseMove = (e) => {
    if (!cardRef.current || !glowRef.current || isTransitioning) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = (y - rect.height / 2) / 12; 
    const rotateY = (rect.width / 2 - x) / 12;
    cardRef.current.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    glowRef.current.style.left = `${e.clientX}px`;
    glowRef.current.style.top = `${e.clientY}px`;
    glowRef.current.style.opacity = '1';
  };

  return (
    <div style={styles.container} onMouseMove={handleMouseMove}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700&display=swap');
        
        /* The main heart spirals from deep space towards the user */
        @keyframes heartRise3D {
          0% { transform: translate(-50%, 50%) translateZ(-1000px) rotateX(0deg) rotateY(0deg); opacity: 0; }
          40% { opacity: 1; }
          100% { transform: translate(-50%, -50%) translateZ(200px) rotateX(360deg) rotateY(1080deg); opacity: 1; }
        }

        /* Particles fly in 3D space: some come at the camera, some fly away */
        @keyframes particleBurst3D {
          0% { transform: translate(-50%, -50%) translateZ(200px) rotateX(0) rotateY(0); opacity: 1; }
          100% { 
            transform: translate(var(--tx), var(--ty)) translateZ(var(--tz)) rotateX(var(--rx)) rotateY(var(--ry)); 
            opacity: 0; 
          }
        }

        /* Final flash to fill the screen */
        @keyframes finalFill {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }

        .particle-container {
          transform-style: preserve-3d;
          position: absolute;
          inset: 0;
        }
      `}</style>

      {isTransitioning && (
        <div style={styles.transitionOverlay}>
          <div className="particle-container">
            <div style={styles.mainHeart}>❤️‍🩹</div>
            
            {/* Generate 50 particles for a dense 3D burst */}
            {[...Array(50)].map((_, i) => {
              const tx = (Math.random() - 0.5) * 2500; // Far horizontal spread
              const ty = (Math.random() - 0.5) * 2500; // Far vertical spread
              const tz = (Math.random() - 0.5) * 1500; // Deep depth spread
              const rx = Math.random() * 720;
              const ry = Math.random() * 720;
              
              return (
                <div 
                  key={i} 
                  style={{
                    ...styles.particle,
                    '--tx': `${tx}px`,
                    '--ty': `${ty}px`,
                    '--tz': `${tz}px`,
                    '--rx': `${rx}deg`,
                    '--ry': `${ry}deg`,
                    animationDelay: '1.4s'
                  }}
                >❤️‍🩹</div>
              );
            })}
          </div>
          <div style={styles.blackout} />
        </div>
      )}

      <div ref={glowRef} style={styles.cursorGlow} />
      
      <div style={{ ...styles.content, opacity: isTransitioning ? 0 : 1, transition: 'opacity 0.6s' }}>
        <h1 style={styles.title}>The Days Together <br /> <span style={styles.highlight}>with Kannaaa</span></h1>
        
        <div style={styles.counterWrapper}>
          <div ref={cardRef} style={styles.glassCard}>
            {[{ label: 'DAYS', value: timeElapsed.days }, { label: 'HOURS', value: timeElapsed.hours }, { label: 'MINS', value: timeElapsed.minutes }, { label: 'SECS', value: timeElapsed.seconds }].map((unit, index, arr) => (
              <React.Fragment key={unit.label}>
                <div style={styles.timeBlock}>
                  <span style={styles.timeValue}>{String(unit.value).padStart(2, '0')}</span>
                  <span style={styles.timeLabel}>{unit.label}</span>
                </div>
                {index < arr.length - 1 && <div style={styles.divider} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <button onClick={handleStartTransition} style={styles.memoryButton}>
          Look over the memories
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { height: '100dvh', width: '100vw', backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', overflow: 'hidden', position: 'relative', perspective: '1500px' },
  cursorGlow: { position: 'fixed', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%', pointerEvents: 'none', transform: 'translate(-50%, -50%)', opacity: 0, transition: 'opacity 0.6s' },
  content: { zIndex: 10, textAlign: 'center', width: '90%', maxWidth: '900px', transformStyle: 'preserve-3d' },
  title: { fontSize: 'clamp(1rem, 3vw, 1.5rem)', fontWeight: '200', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '30px', color: '#555' },
  highlight: { fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontStyle: 'italic', display: 'block', background: 'linear-gradient(to bottom, #fff, #333)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  counterWrapper: { perspective: '1200px', marginTop: '20px' },
  glassCard: { background: 'rgba(255, 255, 255, 0.01)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '30px', padding: '50px 10px', display: 'flex', transition: 'transform 0.1s ease-out' },
  timeBlock: { flex: 1 },
  timeValue: { fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', fontWeight: '700', fontVariantNumeric: 'tabular-nums' },
  timeLabel: { fontSize: '0.5rem', letterSpacing: '0.2em', color: '#333', marginTop: '10px' },
  divider: { width: '1px', height: '50px', backgroundColor: 'rgba(255,255,255,0.03)', alignSelf: 'center' },
  memoryButton: { marginTop: '50px', background: 'none', border: '1px solid #222', color: '#444', padding: '12px 35px', borderRadius: '100px', fontSize: '0.7rem', letterSpacing: '0.2em', cursor: 'pointer', transition: 'all 0.4s' },

  /* 3D Transition Styles */
  transitionOverlay: { position: 'fixed', inset: 0, zIndex: 9999, transformStyle: 'preserve-3d', perspective: '1000px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  mainHeart: { position: 'absolute', left: '50%', top: '50%', fontSize: '6rem', animation: 'heartRise3D 1.5s ease-in-out forwards' },
  particle: { position: 'absolute', left: '50%', top: '50%', fontSize: '2.5rem', opacity: 0, animation: 'particleBurst3D 1s cubic-bezier(0.1, 0.8, 0.3, 1) forwards' },
  blackout: { position: 'absolute', inset: 0, background: '#000', opacity: 0, animation: 'finalFill 0.4s ease-in forwards', animationDelay: '2s' }
};

export default About;