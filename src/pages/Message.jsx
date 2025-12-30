import React, { useEffect, useState } from 'react';
import { useSpring, animated } from '@react-spring/web';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';

function Message() {
  const navigate = useNavigate();
  const [showScrollHint, setShowScrollHint] = useState(true);

  // 1. Custom Diamond Effect
  // Updated handleThankYouPress for faster spinning 3D Diamonds
  const handleThankYouPress = () => {
    const diamond = confetti.shapeFromPath({ 
      path: 'M50 0 L100 50 L50 100 L0 50 Z' 
    });

    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      // Increased particle count for more "bling"
      const particleCount = 25;

      // Burst 1: Left
      confetti({
        particleCount,
        angle: 60,
        spread: 80,
        origin: { x: 0, y: randomInRange(0.2, 0.8) },
        colors: ['#b9f2ff', '#00d2ff', '#3a7bd5', '#ffffff'],
        shapes: [diamond],
        scalar: randomInRange(0.6, 1.4),
        ticks: 300, // Makes them last longer
        gravity: 1.2,
        drift: randomInRange(0, 2),
        // Fast spin simulation
        startVelocity: 45, 
      });

      // Burst 2: Right
      confetti({
        particleCount,
        angle: 120,
        spread: 80,
        origin: { x: 1, y: randomInRange(0.2, 0.8) },
        colors: ['#b9f2ff', '#00d2ff', '#3a7bd5', '#ffffff'],
        shapes: [diamond],
        scalar: randomInRange(0.6, 1.4),
        ticks: 300,
        gravity: 1.2,
        drift: randomInRange(-2, 0),
        startVelocity: 45,
      });

      // Burst 3: Random center drops (Fast Falling)
      confetti({
        particleCount: 10,
        origin: { x: randomInRange(0.1, 0.9), y: -0.2 },
        colors: ['#ffffff', '#e0f7fa'],
        shapes: [diamond],
        gravity: 2.5, // Heavy falling
        scalar: randomInRange(0.3, 0.6),
        ticks: 150,
      });
    }, 150);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) setShowScrollHint(false);
      else setShowScrollHint(true);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = useSpring({
    from: { opacity: 0, transform: 'translateY(30px)' },
    to: { opacity: 1, transform: 'translateY(0px)' },
    config: { tension: 120, friction: 25 },
  });

  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;1,500&family=Poppins:wght@200;300;400;500&display=swap');
        
        html, body { 
          margin: 0; 
          padding: 0; 
          background-color: #050505; 
          overflow-y: auto !important; 
          height: auto !important; 
          min-height: 100vh;
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #050505; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
        
        .thank-you-btn { 
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
            box-shadow: 0 0 10px rgba(0, 210, 255, 0.2);
        }
        .thank-you-btn:hover { 
            transform: scale(1.05); 
            box-shadow: 0 0 25px rgba(0, 210, 255, 0.5);
            background: linear-gradient(45deg, #3a7bd5, #00d2ff) !important; 
        }
        
        @keyframes scroll-ani {
          0% { opacity: 0; transform: translateY(-10px); }
          50% { opacity: 1; }
          100% { opacity: 0; transform: translateY(10px); }
        }
      `}</style>

      {showScrollHint && (
        <div style={styles.scrollHint}>
          <div style={styles.scrollMouse}><div style={styles.scrollWheel} /></div>
          <p style={styles.scrollText}>SCROLL TO READ</p>
        </div>
      )}

      <animated.div style={{ ...styles.content, ...fadeIn }}>
        <button onClick={() => navigate(-1)} style={styles.backButton}>← BACK TO GALLERY</button>

        <div style={styles.letterCard}>
          <span style={styles.date}>ENDING 2025</span>
          <h1 style={styles.greeting}>To My <span style={styles.ital}>Pasakari Thangoo</span>,</h1>
          
          <div style={styles.messageBody}>
            <p style={styles.text}>Already unnaku sonnadhu dhaan but one last Time before 2026 </p>
            <p style={styles.text}>We started to become good friends from after Diwali, Oct 25. From then till now, I have mostly unna neraya tension panni errukaen, kastapadithi errukaen... but again nee ellam vatiyum ena manichi erruka. 🥹❤️‍🩹</p>
            <p style={styles.text}>Ennakaga edhu varikum yaru onum pannadhu illa, even a small thing. But nee enakaga neraya panni erruka. 🤗 Adhu unnaku small things ah errukulaam but enna porutha varaikum those things mean a lot to me. 🥰</p>
            <p style={styles.text}>Nee oru oru vati fight varum podhu enkita pesadhu sollum podhulaa ennaku oru mari kastama errukum. 🥹❤️‍🩹 But nee thirumba pesuvaenu theriyum, but still it happens. 🤍</p>
            <p style={styles.highlight}>Boomiii thangoo, nee nenaikalaam edhuku evan evalo ennaku panranu... 🥹 Ellathukum orae visihyam dhaan, nee ennoda TP<sup style={styles.superscript}>2</sup>K. 🤗❤️</p>
            <p style={styles.text}>Ennoda face ah vechae nee solliduva ennoda manasula ena errukunu. 🥰 In msg la edhuvum oru format base panna mari naa sollala, edhu ellam ennoda manasulaa errundhu vara things... 🥹</p>
            <p style={styles.text}>Naa indha website unnaku B shift la namma varuvom apo kaatalaanu seiyaa start panna, but fate everything collapse aagiduchu adhuku dhaan naa romba feel panna. ❤️‍🩹</p>
            <p style={styles.text}>Epayum Mondays varum podhu naaa unna kovapaduthamaa errukanum nenaipaen... but I used to fail da kannaaa. 🥹🤗 Indha 2025 la ennaku kedachaaa orae good thing nee dhaan ana. 🥰</p>
            
            <p style={{ ...styles.text, color: '#fff', fontWeight: '400' }}>
              But one thing, indhaaa 2026 laa errundhu naaa unna nalla paathukuraen. ❤️‍🩹🤗 Naa epayum unna kooda vae errupaen... unnakaga matum dhaan errupaen. 🥹❤️
            </p>

            <p style={styles.text}>Na epovom unnavitu poga aasa padamataen. 🥹 Neeya poga sonnalum naa unna suthi suthi dhaan varuvaen. 🤗🥰 Ennaku vera edhuvum theriyadhuu nee enkooda errundha andha happiness ehh vera. ❤️‍🩹</p>
            <p style={styles.text}>Daily your morning msg, good evening, good nightzzz... everything makes me feel warm daaa. 🥰🤍 Unnoda daily once view pics, nee nilaa solradhu ellam ennaku rombaaa pudikum. 🥹🤍</p>
            <p style={styles.text}>Finally ennoda Thangooo, Pasakariii and Kannaaaa... 🥰🤗 I'm ending this Year with very good memories and adhuku reason neeee dhaan. ❤️‍🩹🥹</p>
            <p style={styles.text}>Thangamani mama ponnu epayavum ennaku aarudhalaa parisuu kedaiyadhuuuu... 🤍🤗 Ennoda kannaaa oda pasathukuuu potiyum kedaiyadhuuuuuuu. 🥰</p>
            <p style={styles.text}>Epaayum ennoda edhae mari iru, sandaa podu, adi, killuuu, kochikoooo, possessive aagum... 🥹 Edhuku ellam unnaku matum dhaan urimaaa errukuuuuu. 🤗❤️</p>
          </div>

          <div style={styles.signatureSection}>
            <div>
              <p style={styles.closing}>Epaayum koodavae iruuuuuu,</p>
              <p style={styles.signature}>Thanks for the 2025 ❤️‍🩹</p>
            </div>
            <button className="thank-you-btn" onClick={handleThankYouPress} style={styles.thankYouButton}>💎 DIAMOND FOR YOU</button>
          </div>
        </div>
        
        <div style={styles.footerSpacer} />
      </animated.div>
    </div>
  );
}

const styles = {
  container: { width: '100vw', minHeight: '100vh', backgroundColor: '#050505', position: 'relative', paddingTop: '60px', boxSizing: 'border-box', overflowY: 'visible', display: 'block' },
  content: { zIndex: 2, width: '92%', maxWidth: '700px', margin: '0 auto', display: 'flex', flexDirection: 'column' },
  backButton: { background: 'none', border: 'none', color: '#fff', fontSize: '0.7rem', letterSpacing: '2px', cursor: 'pointer', marginBottom: '30px', opacity: 0.4 },
  letterCard: { background: 'rgba(255, 255, 255, 0.02)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.08)', padding: '50px 30px', borderRadius: '12px', boxShadow: '0 40px 100px rgba(0,0,0,0.8)' },
  date: { fontSize: '0.65rem', color: '#666', letterSpacing: '4px', display: 'block', marginBottom: '30px', fontFamily: 'Poppins' },
  greeting: { fontFamily: 'Poppins', fontWeight: '300', fontSize: '1.6rem', marginBottom: '35px', color: '#eee' },
  ital: { fontFamily: 'Playfair Display', fontStyle: 'italic', color: '#00d2ff' },
  messageBody: { lineHeight: '1.9', color: '#bbb', fontFamily: 'Poppins', fontWeight: '300', fontSize: '1.05rem' },
  text: { marginBottom: '25px' },
  highlight: { marginBottom: '25px', color: '#eee', paddingLeft: '15px', borderLeft: '2px solid rgba(0, 210, 255, 0.3)', fontStyle: 'italic' },
  superscript: { fontSize: '0.6em', verticalAlign: 'super', color: '#00d2ff' },
  signatureSection: { marginTop: '50px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' },
  closing: { fontFamily: 'Playfair Display', fontStyle: 'italic', fontSize: '1.1rem', color: '#888', margin: 0 },
  signature: { fontFamily: 'Poppins', fontWeight: '400', fontSize: '1.1rem', marginTop: '8px', color: '#fff' },
  thankYouButton: { 
    background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)', 
    border: 'none', 
    color: '#fff', 
    padding: '14px 28px', 
    borderRadius: '25px', 
    cursor: 'pointer',
    fontFamily: 'Poppins',
    fontSize: '0.8rem',
    fontWeight: '600',
    letterSpacing: '1px'
  },
  footerSpacer: { height: '100px', width: '100%' },
  scrollHint: { position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.3 },
  scrollMouse: { width: '18px', height: '30px', border: '1px solid #fff', borderRadius: '10px', position: 'relative' },
  scrollWheel: { width: '2px', height: '5px', background: '#fff', position: 'absolute', left: '50%', top: '6px', animation: 'scroll-ani 2s infinite' },
  scrollText: { fontSize: '0.5rem', marginTop: '8px', letterSpacing: '2px', color: '#fff' }
};

export default Message;