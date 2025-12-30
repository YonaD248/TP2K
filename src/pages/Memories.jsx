import React, { useState, useEffect } from 'react';
import { useSpring, animated } from '@react-spring/web';
import { useNavigate } from 'react-router-dom';

// 1. LOCAL IMAGE IMPORTS
import img1 from '../assets/image1.jpg';
import img2 from '../assets/image2.jpg';
import img3 from '../assets/image3.jpeg';
import img4 from '../assets/image4.jpeg';
import img5 from '../assets/image5.jpeg';
import img6 from '../assets/image6.jpeg';

function Memories() {
  const navigate = useNavigate();
  const [expandedImage, setExpandedImage] = useState(null);
  const [imagePositions, setImagePositions] = useState({});
  const [isFlashing, setIsFlashing] = useState(false);

  const gallery = [
    { id: 1, title: "Oct 27, 2025 🤗", subtitle: "First pic of urs in my Phone Pasakariiiii", url: img1 },
    { id: 2, title: "Birthday Azhagiii😍", subtitle: "When your Birthday felt like mine Thangooo", url: img2 },
    { id: 3, title: "Before Diwali💖", subtitle: "First time we took piczzz with together..", url: img3 },
    { id: 4, title: "New Canteen❤️‍🔥", subtitle: "First Pic da kannaaa", url: img4 },
    { id: 5, title: "After a Fight🥰", subtitle: "Namma kutty fightszzz ku aprom...", url: img5 },
    { id: 6, title: "Endless Anbuu❤️‍🩹🫂", subtitle: "Last Pic of this Year", url: img6 },
  ];

  // Track positions of cards for the transition animation
  useEffect(() => {
    const updatePositions = () => {
      const newPositions = {};
      gallery.forEach(img => {
        const cardElement = document.getElementById(`img-container-${img.id}`);
        if (cardElement) {
          const rect = cardElement.getBoundingClientRect();
          newPositions[img.id] = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
        }
      });
      setImagePositions(newPositions);
    };
    updatePositions();
    window.addEventListener('resize', updatePositions);
    window.addEventListener('scroll', updatePositions);
    return () => {
      window.removeEventListener('resize', updatePositions);
      window.removeEventListener('scroll', updatePositions);
    };
  }, [gallery]);

  // Spring animation for the 3D Flip and Scale
  const springProps = useSpring({
    to: async (next) => {
      if (expandedImage) {
        const originalPos = imagePositions[expandedImage.id];
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const scale = Math.min((screenWidth * 0.85) / originalPos.width, (screenHeight * 0.8) / originalPos.height);

        await next({
          opacity: 1,
          x: (screenWidth / 2) - (originalPos.left + originalPos.width / 2),
          y: (screenHeight / 2) - (originalPos.top + originalPos.height / 2),
          scale: scale,
          rotateY: 0,
          rotateX: 0,
        });
      } else {
        // Initial state for flip effect
        await next({ opacity: 0, scale: 0.3, x: 0, y: 0, rotateY: -90, rotateX: 10 });
      }
    },
    config: { mass: 1.2, tension: 220, friction: 28 }
  });

  const handleImageClick = (img) => {
    setExpandedImage(img);
    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 350); // Duration of the flash
  };

  return (
    <div style={mStyles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,500&family=Poppins:wght@200;300;400&display=swap');
        
        html, body { 
          overflow-y: auto !important; 
          height: auto !important; 
          background-color: #000; 
          margin: 0; 
          padding: 0; 
        }
        .memory-card { 
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
          cursor: pointer; 
        }
        .memory-card:hover { 
          transform: translateY(-8px) scale(1.02); 
        }
      `}</style>

      {/* Flash Overlay Element */}
      <div style={{
        ...mStyles.flashOverlay,
        opacity: isFlashing ? 1 : 0,
        pointerEvents: 'none'
      }} />

      <button onClick={() => navigate(-1)} style={mStyles.backButton}>←</button>
      
      <div style={mStyles.header}>
        <h1 style={mStyles.title}>OUR <span style={mStyles.ital}>Gallery</span></h1>
        <p style={mStyles.subtitle}>MOMENTS KEPT FOREVER</p>
      </div>

      <div style={mStyles.grid}>
        {gallery.map((img) => (
          <div 
            key={img.id} 
            className="memory-card"
            onClick={() => handleImageClick(img)}
            style={{
              ...mStyles.card,
              opacity: expandedImage ? (expandedImage.id === img.id ? 0 : 0.2) : 1,
            }}
          >
            <div id={`img-container-${img.id}`} style={mStyles.imageWrapper}>
              <img src={img.url} alt={img.title} style={mStyles.image} />
            </div>
            
            <div style={mStyles.textSection}>
              <h3 style={mStyles.cardTitle}>{img.title}</h3>
              <p style={mStyles.cardSubtitle}>{img.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={mStyles.footer}>
          <button onClick={() => navigate('/message')} style={mStyles.messageButton}>
            A MESSAGE FOR YOU
          </button>
      </div>

      {expandedImage && (
        <div style={mStyles.modalOverlay}>
          <div style={mStyles.backdrop} onClick={() => setExpandedImage(null)} />
          <animated.div
            style={{
              ...mStyles.expandedWrapper,
              ...springProps,
              left: imagePositions[expandedImage.id]?.left,
              top: imagePositions[expandedImage.id]?.top,
              width: imagePositions[expandedImage.id]?.width,
              height: imagePositions[expandedImage.id]?.height,
            }}
          >
            <img 
              src={expandedImage.url} 
              alt="" 
              style={mStyles.expandedImage} 
              onClick={() => setExpandedImage(null)} 
            />
          </animated.div>
        </div>
      )}
    </div>
  );
}

const mStyles = {
  container: { 
    minHeight: '100vh', width: '100vw', backgroundColor: '#000', 
    padding: '80px 20px', color: '#fff', boxSizing: 'border-box', 
    overflowX: 'hidden' 
  },
  flashOverlay: {
    position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
    backgroundColor: '#fff', zIndex: 2000,
    transition: 'opacity 0.35s ease-out'
  },
  backButton: {
    position: 'fixed', top: '25px', left: '25px', zIndex: 1000,
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', 
    width: '45px', height: '45px', borderRadius: '50%', cursor: 'pointer', backdropFilter: 'blur(10px)'
  },
  header: { textAlign: 'center', marginBottom: '60px' },
  title: { fontSize: '2.5rem', fontWeight: '200', margin: 0, letterSpacing: '2px' },
  ital: { fontFamily: 'Playfair Display', fontStyle: 'italic', color: '#555' },
  subtitle: { fontSize: '0.7rem', color: '#888', letterSpacing: '0.5em', marginTop: '10px' },
  
  grid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(2, 1fr)', 
    gap: '20px', 
    maxWidth: '800px', 
    margin: '0 auto',
    alignItems: 'start' 
  },
  card: { 
    background: 'rgba(255,255,255,0.03)', 
    borderRadius: '15px', 
    overflow: 'hidden', 
    border: '1px solid rgba(255,255,255,0.05)',
    height: 'fit-content'
  },
  imageWrapper: { width: '100%', height: 'auto', overflow: 'hidden' },
  image: { 
    width: '100%', 
    height: 'auto', 
    display: 'block', 
    objectFit: 'contain' 
  },
  
  textSection: { padding: '15px', textAlign: 'center' },
  cardTitle: { margin: '0 0 5px 0', fontSize: '0.9rem', fontWeight: '400', color: '#eee', fontFamily: 'Poppins' },
  cardSubtitle: { 
    margin: 0, fontSize: '0.8rem', color: '#bbb', 
    fontWeight: '300', fontStyle: 'italic', fontFamily: 'Playfair Display',
    lineHeight: '1.4', letterSpacing: '0.02em'
  },

  footer: { marginTop: '100px', display: 'flex', justifyContent: 'center' },
  messageButton: {
    background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#fff',
    padding: '18px 45px', borderRadius: '100px', fontSize: '0.7rem', letterSpacing: '0.2em', cursor: 'pointer', backdropFilter: 'blur(10px)'
  },

  modalOverlay: { 
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
    zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
    perspective: '1200px'
  },
  backdrop: { position: 'absolute', width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(10px)' },
  expandedWrapper: { 
    position: 'absolute', zIndex: 1001,
    transformStyle: 'preserve-3d'
  },
  expandedImage: { width: '100%', height: '100%', objectFit: 'contain', borderRadius: '10px', cursor: 'zoom-out' }
};

export default Memories;