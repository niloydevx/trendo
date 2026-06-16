"use client";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import {
  ScrollReveal,
  StaggerReveal,
  staggerItem,
  slideLeft,
} from "@/components/motion";
import Link from "next/link";

export default function OriginPage() {
  // Premium smooth 60fps animation configurations
  const premiumImageReveal = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Reusable ultra-premium styling for the glassy collage look
  const premiumImageStyle = {
    width: "100%",
    height: "auto",
    objectFit: "cover" as const,
    borderRadius: "24px",
    boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.4)", 
    background: "rgba(255, 255, 255, 0.03)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.08)", 
  };

  // --- Typing Animation Logic ---
  const textToType =
    "• Where fashion meets motion.\n• Where scrolling becomes shopping.\n• Where creators become brands.\n\nWelcome to Trendo.";
  
  const taglineText = "Creators are the new icons.\nTrendo is the runway.";

  const typingContainer = {
    hidden: {}, 
    visible: {
      transition: {
        delayChildren: 0.4, 
        staggerChildren: 0.03, 
      },
    },
  };

  const typingChar = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }, 
  };

  return (
    <PageTransition>
      {/* Page Hero */}
      <div
        className="page-hero"
        style={{
          borderBottom: "none",
          paddingBottom: "10px",
          marginBottom: "0px",
        }}
      >
        <ScrollReveal>
          <span className="page-hero-head">Origin</span>
        </ScrollReveal>
      </div>

      {/* Origin Section */}
      <section
        className="origin-section"
        id="origin"
        style={{
          borderTop: "none",
          paddingTop: "20px",
          marginTop: "0px",
        }}
      >
        <ScrollReveal variant={slideLeft} className="origin-left">
          {/* --- TOP 2 IMAGES ONLY --- */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "6px",
              alignItems: "start",
              width: "100%", 
              paddingBottom: "2rem",
            }}
          >
            {/* Image 1: Top Left */}
            <motion.img
              variants={premiumImageReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              src="/orgin/1.jpeg"
              alt="Trendo Inspiration 1"
              style={{ ...premiumImageStyle, aspectRatio: "4/5", zIndex: 1 }}
            />

            {/* Image 2: Top Right */}
            <motion.img
              variants={premiumImageReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 }}
              src="/orgin/3.jpeg"
              alt="Trendo Inspiration 2"
              style={{
                ...premiumImageStyle,
                aspectRatio: "3/4",
                marginTop: "20%", 
                zIndex: 2,
              }}
            />
          </div>
        </ScrollReveal>

        <div className="origin-right">
          <ScrollReveal delay={0.15}>
            <h2 style={{ opacity: 0.7 }}>
              Trendo began with <i>a simple belief</i>: shopping should feel
              personal, social, and inspiring.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.25}>
            <p>
              We saw creators shaping culture but lacking a space to bridge
              inspiration with commerce. So we built Trendo, where discovery is
              effortless, and influence becomes independence.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <p>
              More than a marketplace, this is the new era of shoptertainment.
            </p>
          </ScrollReveal>

          {/* Typewriter Animation */}
          <motion.div
            className="origin-tagline"
            style={{ opacity: 0.4 }}
            variants={typingContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {textToType.split("").map((char, index) => {
              if (char === "\n") return <br key={index} />;
              return (
                <motion.span key={index} variants={typingChar}>
                  {char}
                </motion.span>
              );
            })}
          </motion.div>

          <ScrollReveal delay={0.35}>
            <div
              style={{
                display: "flex",
                gap: "12px",
                justifyContent: "center",
                marginTop: "14px",
                flexWrap: "wrap",
              }}
            >
              {/* Google Play */}
              <a
                href="#"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "#000",
                  color: "#fff",
                  padding: "8px 14px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  minWidth: "150px",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <img
                  src="https://imgs.search.brave.com/BRXcD4iaX7N7RXX5b2ues7rPiumLO6jABWJKycKQM3o/rs:fit:32:32:1:0/g:ce/aHR0cDovL2Zhdmlj/b25zLnNlYXJjaC5i/cmF2ZS5jb20vaWNv/bnMvYjgwZWUzMzVj/YTc2M2VmMDJlYjE2/YmIyYzA3Y2IwZDkx/ZGViYmUxOGU1Njk4/NGI0NDNhOTQ1N2Mw/MDYyNjk4Ny9wbGF5/Lmdvb2dsZS5jb20v"
                  alt="Google Play"
                  style={{ height: "22px" }}
                />
                <div>
                  <span style={{ display: "block", fontSize: "10px", opacity: 0.8, letterSpacing: "0.8px" }}>
                    GET IT ON
                  </span>
                  <span style={{ display: "block", fontSize: "15px", fontWeight: 600 }}>
                    Google Play
                  </span>
                </div>
              </a>

              {/* App Store */}
              <a
                href="#"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "#000",
                  color: "#fff",
                  padding: "8px 14px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  minWidth: "150px",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <img
                  src="https://imgs.search.brave.com/2_geHUC6TMLGUOsF-lwtxl4QQ1jsws3SydAEX1d8cik/rs:fit:32:32:1:0/g:ce/aHR0cDovL2Zhdmlj/b25zLnNlYXJjaC5i/cmF2ZS5jb20vaWNv/bnMvMTQwZGI5NTE3/MjFmNDhiMzk1Mzk3/ODcyOGU2ZTAxMWFj/YzVhZmMyNWRiYzVl/MDA5OWUxMTBkY2Ji/ZmY5YjExMS93d3cu/YXBwbGUuY29tLw"
                  alt="App Store"
                  style={{ height: "22px" }}
                />
                <div>
                  <span style={{ display: "block", fontSize: "10px", opacity: 0.8 }}>
                    Download on the
                  </span>
                  <span style={{ display: "block", fontSize: "15px", fontWeight: 600 }}>
                    App Store
                  </span>
                </div>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Built Section */}
      <section className="built-section">
        <div className="built-inner">
          <div className="built-left">
            
            {/* --- REMAINING 2 IMAGES --- */}
            <ScrollReveal delay={0.05}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "6px", 
                  alignItems: "start",
                  marginBottom: "2rem",
                  width: "105%", // সামান্য বড় করা হলো যাতে পেজ না ভাঙে
                  marginLeft: "-2.5%", // সেন্টারে রাখার জন্য ব্যালেন্স করা হলো
                }}
              >
                {/* Image 3: Bottom Left (Aspect Ratio পরিবর্তন করে লম্বা করা হয়েছে) */}
                <motion.img
                  variants={premiumImageReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: 0.2 }}
                  src="/orgin/2.jpeg"
                  alt="Trendo Inspiration 3"
                  style={{
                    ...premiumImageStyle,
                    aspectRatio: "4/5", // স্কয়ারের বদলে লম্বাটে করা হলো
                    zIndex: 3,
                  }}
                />
                {/* Image 4: Bottom Right (Aspect Ratio পরিবর্তন করা হয়েছে) */}
                <motion.img
                  variants={premiumImageReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: 0.3 }}
                  src="/orgin/4.jpeg"
                  alt="Trendo Inspiration 4"
                  style={{
                    ...premiumImageStyle,
                    aspectRatio: "3/4", // উপরেরটার মতো করে ব্যালেন্স করা হলো
                    marginTop: "20%", 
                    zIndex: 1,
                  }}
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2>Built for the next.</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p>
                A new generation shops through inspiration. Trendo transforms
                content into commerce through immersive, creator-driven
                experiences.
              </p>
            </ScrollReveal>
            
            {/* Updated Tagline with Italic and Typing Animation */}
            <ScrollReveal delay={0.3}>
              <motion.div
                className="built-tagline"
                style={{ fontStyle: "italic" }}
                variants={typingContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
              >
                {taglineText.split("").map((char, index) => {
                  if (char === "\n") return <br key={index} />;
                  return (
                    <motion.span key={index} variants={typingChar}>
                      {char}
                    </motion.span>
                  );
                })}
              </motion.div>
            </ScrollReveal>

          </div>
          <StaggerReveal className="built-right">
            {[
              {
                title: "Fashion & Beauty Brands",
                desc: "​Elevate your digital presence without relying on algorithmic shifts. Connect with modern consumers through immersive storytelling and turn audience inspiration into instant shopping.",
              },
              {
                title: "Creators & Influencers",
                desc: "Turn your feed into a commerce engine. Every video is a storefront. Every view is a sale.",
              },
              {
                title: "Culture Seekers",
                desc: "​A living mood board you can actually shop from. Discover looks from creators and make them yours instantly.",
              },
            ].map(({ title, desc }) => (
              <motion.div
                key={title}
                variants={staggerItem}
                style={{ marginBottom: "2.5rem" }}
              >
                <div style={{ opacity: 0.7 }}>
                  <h3 style={{ marginBottom: "0.75rem", fontSize: "1.5rem" }}>
                    {title}
                  </h3>
                  <p style={{ lineHeight: "1.6" }}>{desc}</p>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </PageTransition>
  );
}