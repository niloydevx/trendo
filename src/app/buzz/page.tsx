"use client"
import { motion } from 'framer-motion'
import PageTransition from '@/components/PageTransition'
import { ScrollReveal, StaggerReveal, staggerItem } from '@/components/motion'
import Link from 'next/link'

const buzzCards = [
  { src: '/buzz/1.jpeg' },
  { src: '/buzz/2.jpeg' },
  { src: '/buzz/3.jpeg' },
  { src: '/buzz/4.jpeg' },
  { src: '/buzz/5.jpeg' },
  { src: '/buzz/6.jpeg' },
  { src: '/buzz/7.jpeg' },
  { src: '/buzz/8.jpeg' },
]

export default function BuzzPage() {
  return (
    <PageTransition>
      <div className="page-hero" style={{ borderBottom: 'none', paddingBottom: '1rem' }}>
        <ScrollReveal><span className="page-hero-head">Buzz</span></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1
            className="section-tag"
            style={{
              opacity: 0.75,
              lineHeight: 1.1,
              letterSpacing: "-0.5px",
              fontSize: "clamp(24px, 5vw, 48px)"
            }}
          >
            Where trends<br />
            <span
              style={{
                fontWeight: 300,
                opacity: 0.9,
              }}
            >
              come alive.
            </span>
          </h1>
        </ScrollReveal>
      </div>

      <StaggerReveal className="buzz-grid">
        {buzzCards.map(({ src }, index) => (
          <motion.div key={index} variants={staggerItem} className="buzz-card">
            <img 
              src={src} 
              alt={`Buzz trend ${index + 1}`}
            />
          </motion.div>
        ))}
      </StaggerReveal>

      <section className="buzz-section" id="buzz" style={{ opacity: 0.7, paddingTop: '1rem', borderTop: 'none' }}>
        <div className="buzz-header">
          <ScrollReveal delay={0.2} className="buzz-subtitle">
            <div>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0', fontWeight: 600 }}>Trendo is the core of the aesthetic community.</h4>
                  <p style={{ margin: 0, fontSize: '0.9em' }}>Where creators shape the next trend. See what the world is watching, loving, and shopping in real time.</p>
                </div>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0', fontWeight: 600 }}>Curated by creators.</h4>
                  <p style={{ margin: 0, fontSize: '0.9em' }}>No corporate curation. Real style, defined by the people who shape the next aesthetic.</p>
                </div>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0', fontWeight: 600 }}>Driven by culture.</h4>
                  <p style={{ margin: 0, fontSize: '0.9em' }}>Moving past generic feeds. We capture the subcultures, the hype, and the viral moments the exact second they drop.</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <style jsx global>{`
        /* Premium Masonry Layout - Ultra Tight Grid */
        .buzz-grid {
          display: block !important;
          column-count: 5 !important;
          column-gap: 3px !important; /* 3px horizontal gap */
          width: 100%;
        }

        .buzz-card {
          break-inside: avoid;
          margin-bottom: 3px !important; /* 3px vertical gap */
          display: inline-block;
          width: 100%;
          border-radius: 5px; 
          overflow: hidden;
          background-color: transparent;
          transition: transform 0.4s var(--ease-out), border-color 0.4s;
        }
        
        .buzz-card img {
          width: 100% !important;
          height: auto !important;
          display: block;
          border-radius: 5px; /* Slightly smaller to fit inside the 3px border perfectly */
          object-fit: cover;
        }

        .buzz-card:hover {
          transform: translateY(-8px);
          border-color: #ffffff;
        }

        /* Tablet Layout */
        @media (max-width: 1024px) {
          .buzz-grid {
            column-count: 4 !important;
            column-gap: 3px !important;
          }
        }
        
        /* Mobile Layout */
        @media (max-width: 768px) {
          .buzz-grid {
            column-count: 3 !important;
            column-gap: 3px !important;
            padding: 1rem 3vw !important;
          }
          .buzz-card {
            border-radius: 5px;
            margin-bottom: 3px !important;
          }
          .buzz-card img {
            border-radius: 5px;
          }
        }
        
        /* Small Mobile Layout */
        @media (max-width: 480px) {
          .buzz-grid {
            column-count: 3 !important;
            column-gap: 3px !important;
            padding: 1rem !important;
          }
        }
      `}</style>
    </PageTransition>
  )
}