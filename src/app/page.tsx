"use client";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { ScrollReveal } from "@/components/motion";
import PageTransition from "@/components/PageTransition";

const PLAY_ICON = 'https://imgs.search.brave.com/BRXcD4iaX7N7RXX5b2ues7rPiumLO6jABWJKycKQM3o/rs:fit:32:32:1:0/g:ce/aHR0cDovL2Zhdmlj/b25zLnNlYXJjaC5i/cmF2ZS5jb20vaWNv/bnMvYjgwZWUzMzVj/YTc2M2VmMDJlYjE2/YmIyYzA3Y2IwZDkx/ZGViYmUxOGU1Njk4/NGI0NDNhOTQ1N2Mw/MDYyNjk4Ny9wbGF5/Lmdvb2dsZS5jb20v';
const APP_STORE_ICON = `https://imgs.search.brave.com/2_geHUC6TMLGUOsF-lwtxl4QQ1jsws3SydAEX1d8cik/rs:fit:32:32:1:0/g:ce/aHR0cDovL2Zhdmlj/b25zLnNlYXJjaC5i/cmF2ZS5jb20vaWNv/bnMvMTQwZGI5NTE3/MjFmNDhiMzk1Mzk3/ODcyOGU2ZTAxMWFj/YzVhZmMyNWRiYzVl/MDA5OWUxMTBkY2Ji/ZmY5YjExMS93d3cu/YXBwbGUuY29tLw`;

// ── RESPONSIVE STYLES ──
const responsiveStyles = `
  /* ==========================================
     ১. SPLIT LAYOUT (Creator Fund / Vision) 
     ========================================== */
  @media (max-width: 768px) {
    .responsive-split {
      display: flex !important; 
      flex-direction: column !important; 
    }
    
    .responsive-image-panel {
      order: 1 !important; 
      width: 100% !important;
      height: 45vh !important; 
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;
      
      position: -webkit-sticky !important;
      position: sticky !important;
      top: 0 !important;
      z-index: 20 !important;
      
      padding: 0 !important;
      background: #000 !important; 
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    
    .responsive-text-panel {
      order: 2 !important; 
      width: 100% !important;
      z-index: 10 !important;
      position: relative !important;
      background: #050505 !important;
    }

    .responsive-text-block {
      height: auto !important;
      min-height: 60vh !important;
      padding: 40px 5vw 100px 5vw !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: flex-start !important;
    }

    .mobile-title {
      font-size: clamp(28px, 8vw, 36px) !important;
    }
      
    .mobile-img-radius {
      border-radius: 0px !important;
    }
  }

  /* ==========================================
     ২. TEAM SECTION (Desktop & Mobile)
     ========================================== */
  
  /* --- Team Container (Centered) --- */
  .team-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 24px;
    width: 100%;
  }

  /* --- Team Card Design --- */
  .team-card-inner {
    display: flex;
    flex-direction: column; 
    align-items: center; 
    justify-content: center;
    text-align: center; 
    padding: 32px 40px;
    gap: 16px;
    border-radius: 20px;
    border: 1px solid rgba(255,255,255,0.05);
    background: #0a0a0a;
    min-width: 250px;
    transition: all 0.3s ease;
  }
  
  .team-card-inner:hover {
    background: #111111;
    transform: translateY(-4px);
    border-color: rgba(255,255,255,0.1);
  }

  .team-card-inner img {
    width: 80px; 
    height: 80px;
    border-radius: 50%;
    object-fit: cover;
    margin: 0 auto;
  }

  .team-card-text {
    text-align: center;
  }
  
  .team-card-text h3 {
    font-size: 18px; 
    color: #fff; 
    margin-bottom: 6px; 
    font-weight: 600;
  }
  
  .team-card-text p {
    font-size: 12px; 
    color: rgba(255,255,255,0.5); 
    text-transform: uppercase; 
    letter-spacing: 1px; 
    margin: 0;
    font-weight: 500;
  }

  /* --- Mobile Layout Overrides --- */
  @media (max-width: 768px) {
    .team-grid {
      gap: 16px !important;
    }

    .team-card-inner {
      padding: 24px 20px !important;
      min-width: 160px;
      gap: 12px !important;
    }

    .team-card-inner img {
      width: 64px !important; 
      height: 64px !important;
    }
  }
`;

// ── STATIC TEAM DATA ──
const staticTeamMembers = [
  {
    id: "1",
    name: "Noor Konica",
    role: "FOUNDER",
    img: "/team/noor.jpg", // Replace with your actual image path
  },
];

// ── DATA ARRAYS ──
const scrollFeatures = [
  {
    title: "Scroll It. Love It. Own It",
    desc: "Trendo turns your daily scroll into a curated style journey. Discover real looks from creators you trust, find your exact aesthetic, and shop directly from your feed, no redirection, no hassle.",
    img: "/app-img/1.jpeg",
  },
  {
    title: "No Links. No Delays. Just Shop",
    desc: "Forget jumping between apps or searching for links in bio. Trendo integrates style inspiration with seamless checkout, making it easier than ever to grab the looks directly from your video feed.",
    img: "/app-img/2.jpeg",
  },
  {
    title: "Your Style, Documented",
    desc: "Trendo gives you the canvas to define your visual identity. Build your personal moodboards, organize your favorite looks, and share your unique fashion perspective with a community that vibes with you.",
    img: "/app-img/3.jpeg",
  },
];

const editorialData = [
  {
    title: "OUR SOUL",
    desc: "Trendo isn't just about what's in; it’s about who’s next. By bringing together culture-shapers and a vibrant community of everyday creators, we map out the future of fashion and lifestyle, ensuring the conversation is always alive, and always open to all.",
    img: "/slider1/1.jpg",
  },
  {
    title: "Stories You Can Wear",
    desc: "​Trendo is redefining style storytelling for a fast-paced world. Explore interactive lookbooks, discover emerging voices, and shop the exact aesthetic you love, seamlessly.",
    img: "/slider1/2.jpg",
  },
  {
    title: "The Rhythm of Trends",
    desc: "From retro inspirations to internet subcultures, Trendo maps out the fast-moving world of fashion. Stay ahead of the curve with a curated feed that never misses a beat.",
    img: "/slider1/3.jpg",
  },
  {
    title: "Creator Fund",
    desc: "Your creativity shouldn't just get likes, it should get funded. The Trendo Creator Fund turns your unique perspective into a career. By rewarding your true engagement and driving sales, we back you with direct monetization, brand partnerships, and total creative freedom.",
    img: "/slider1/4.jpg",
  },
];

// ── COMPONENTS ──
function EditorialTextBlock({ data, index, setActiveIndex }: any) {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-40% 0px -40% 0px" });

  useEffect(() => {
    if (isInView) setActiveIndex(index);
  }, [isInView, index, setActiveIndex]);

  return (
    <div
      ref={ref}
      className="responsive-text-block"
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingRight: "10%",
        paddingLeft: "5vw",
      }}
    >
      <motion.div
        initial={false}
        animate={{ opacity: isInView ? 1 : 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* ── ALIGNMENT FIX ── */}
        <div style={{ display: "flex", alignItems: "center", gap: data.tag ? "16px" : "0px", marginBottom: "24px" }}>
          {data.tag && (
            <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", color: "#fff", fontWeight: 600 }}>
              {data.tag}
            </span>
          )}
          <div style={{ height: "1px", width: "40px", backgroundColor: "rgba(255,255,255,0.4)" }}></div>
        </div>
        
        <h2 className="mobile-title" style={{ fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 500, marginBottom: "24px", lineHeight: 1.1 }}>
          {data.title}
        </h2>
        <p style={{ fontSize: "18px", color: "rgba(255, 255, 255, 0.6)", lineHeight: 1.7, fontWeight: 300 }}>
          {data.desc}
        </p>
      </motion.div>
    </div>
  );
}

// 2. The 4-Step Dynamic Section (Vision & Editorial)
function VisionEditorialSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section style={{ position: "relative", maxWidth: "1400px", margin: "0 auto", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="responsive-split" style={{ display: "flex", position: "relative" }}>
        
        {/* Right Side: Image Panel */}
        <div className="responsive-image-panel" style={{
          width: "55%", position: "sticky", top: 0, height: "100vh",
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden", zIndex: 1, padding: "40px"
        }}>
          
          <div style={{ position: "absolute", width: 0, height: 0, overflow: "hidden", opacity: 0 }}>
            {editorialData.map((data, i) => (
              <img key={`preload-ed-${i}`} src={data.img} alt={`Preload ${i}`} />
            ))}
          </div>

          <AnimatePresence>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{ position: "absolute", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <img
                src={editorialData[activeIndex]?.img || "/slider1/1.jpg"}
                className="mobile-img-radius"
                style={{
                  width: "100%", height: "100%", 
                  objectFit: "cover",
                  borderRadius: "24px",
                  boxShadow: "0 30px 60px rgba(0,0,0,0.5)"
                }}
                alt={editorialData[activeIndex]?.title || "Editorial Image"}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left Side: Text Panel */}
        <div className="responsive-text-panel" style={{ width: "45%", position: "relative", zIndex: 2 }}>
          {editorialData.map((data, i) => (
            <EditorialTextBlock key={i} data={data} index={i} setActiveIndex={setActiveIndex} />
          ))}
        </div>
      </div>
    </section>
  );
}

// 3. Horizontal Scrolling Text Component
function HorizontalScrollText() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["20%", "-80%"]);

  return (
    <section ref={targetRef} style={{ height: "300vh", position: "relative" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <motion.div style={{ x, display: "flex", whiteSpace: "nowrap" }}>
          <h1
            style={{
              fontSize: "clamp(120px, 20vw, 350px)",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              margin: 0,
              color: "#fff",
              fontWeight: 400,
              letterSpacing: "-0.04em",
              display: "flex",
              gap: "4vw",
            }}
          >
            <span>Future</span>
            <span style={{ WebkitTextStroke: "2px rgba(255, 255, 255, 0.4)", color: "transparent" }}>
              Of
            </span>
            <span>Shopping.</span>
          </h1>
        </motion.div>
      </div>
    </section>
  );
}

// 4. Feature Scroll Text Block
function ScrollTextBlock({ feature, index, setActiveIndex }: any) {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-40% 0px -40% 0px" });

  useEffect(() => {
    if (isInView) setActiveIndex(index);
  }, [isInView, index, setActiveIndex]);

  return (
    <div
      ref={ref}
      className="responsive-text-block"
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingRight: "10%",
        paddingLeft: "5vw",
      }}
    >
      <motion.h2
        className="mobile-title"
        style={{
          fontSize: "clamp(32px, 4vw, 48px)",
          fontWeight: 600,
          marginBottom: "24px",
          lineHeight: 1.1,
          color: isInView ? "#fff" : "rgba(255,255,255,0.3)",
          transition: "color 0.5s ease",
        }}
      >
        {feature.title}
      </motion.h2>
      <motion.p
        style={{
          fontSize: "18px",
          color: isInView ? "rgba(255, 255, 255, 0.7)" : "rgba(255,255,255,0.1)",
          lineHeight: 1.6,
          transition: "color 0.5s ease",
        }}
      >
        {feature.desc}
      </motion.p>
    </div>
  );
}

// ── MAIN PAGE COMPONENT ──
export default function Home() {
  const [activeStickyIndex, setActiveStickyIndex] = useState(0);

  return (
    <PageTransition>
      <style dangerouslySetInnerHTML={{ __html: responsiveStyles }} />

      {/* ── HERO ── */}
      <section className="hero" id="hero">
        <motion.div
          className="hero-image-container"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src="/hero.png" alt="Trendo Mood Board" className="hero-mood-image" />
        </motion.div>
        <div className="hero-content">
          <motion.h1
            className="hero-logo-large"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            trendo
          </motion.h1>
          <motion.div
            className="hero-tagline"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
          >
            Scroll. Discover. Shop.
          </motion.div>
          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            Shop Through Creators.
          </motion.p>
          <motion.p
            className="hero-sub-small"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.27 }}
          >
            From Content to Cart
          </motion.p>
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.36 }}
          >
            <a href="#" className="btn-pill play-store-btn">
              <img src={PLAY_ICON} className="btn-icon" alt="" />
              PLAY STORE
            </a>
            <a href="#" className="btn-pill play-store-btn">
              <img src={APP_STORE_ICON} className="btn-icon" alt="" />
              APP STORE
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── MANIFESTO ── */}
      <section style={{ padding: "120px 5vw", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <ScrollReveal
            variant={{
              hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
              visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            <p style={{ 
              textAlign: "left",       
              fontWeight: 300,         
              fontSize: "clamp(20px, 3vw, 32px)", 
              lineHeight: 1.6,         
              color: "rgba(255, 255, 255, 0.65)", 
              margin: 0
            }}>
              Trendo is a creator-led social commerce platform where fashion,
              beauty, and culture come together through short-form video. Discover
              products through creators you love and shop instantly without
              leaving the experience.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── THE 4-STEP VISION & EDITORIAL SECTION ── */}
      <VisionEditorialSection />

      {/* ── HORIZONTAL SCROLLING TEXT (Rodeo Style) ── */}
      <HorizontalScrollText />

      {/* ── SECOND DYNAMIC SCROLL SECTION (NOW WIDE & NORMAL) ── */}
      <section style={{ position: "relative", maxWidth: "1400px", margin: "0 auto" }}>
        <div className="responsive-split" style={{ display: "flex", position: "relative" }}>
          
          {/* Right Side: Normal Wide Image Container */}
          <div className="responsive-image-panel" style={{
            width: "50%", position: "sticky", top: 0, height: "100vh",
            display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, padding: "40px"
          }}>
            
            <div style={{ position: "absolute", width: 0, height: 0, overflow: "hidden", opacity: 0 }}>
              {scrollFeatures.map((feat, i) => (
                <img key={`preload-feat-${i}`} src={feat.img} alt={`Preload ${i}`} />
              ))}
            </div>

            <AnimatePresence>
              <motion.div
                key={activeStickyIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{ position: "absolute", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <img
                  src={scrollFeatures[activeStickyIndex]?.img}
                  className="mobile-img-radius"
                  style={{ 
                    width: "100%", 
                    height: "100%", 
                    objectFit: "cover", 
                    borderRadius: "24px",
                    boxShadow: "0 30px 60px rgba(0,0,0,0.5)"
                  }}
                  alt="Feature Interface"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left Side: Text Panel */}
          <div className="responsive-text-panel" style={{ width: "50%", position: "relative", zIndex: 2 }}>
            {scrollFeatures.map((feat, i) => (
              <ScrollTextBlock key={i} feature={feat} index={i} setActiveIndex={setActiveStickyIndex} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM SECTION (CENTERED & STATIC) ── */}
      <section style={{ padding: "40px 5vw 60px 5vw", backgroundColor: "#000" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>

          {/* Grid Container */}
          <div className="team-grid">
            {staticTeamMembers.map((member, i) => (
              <motion.div
                key={member.id}
                className="team-card-inner"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <img
                  src={member.img}
                  alt={member.name}
                />
                <div className="team-card-text">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </PageTransition>
  );
}