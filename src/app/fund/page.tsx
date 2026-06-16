"use client"
import { motion } from 'framer-motion'

import PageTransition from '@/components/PageTransition'
import { ScrollReveal, StaggerReveal, staggerItem, slideRight } from '@/components/motion'
import Link from 'next/link'

const perks = [
  { title: 'Monetize your content.', desc: 'Earn from every sale you drive. Your influence has real, measurable value.' },
  { title: 'Grow your audience.', desc: 'Top-performing creators get elevated visibility across the platform weekly.' },
  { title: 'Build your brand.', desc: 'Access exclusive opportunities and partnerships. Creators are the new storefronts.' },
]

export default function FundPage() {
  return (
    <PageTransition>
      {/* Added responsive styling to reorder elements on mobile (Images on top, text on bottom) */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @media (max-width: 768px) {
            .fund-inner {
              display: flex;
              flex-direction: column;
            }
            .fund-right {
              order: 1;
              margin-bottom: 20px; /* Adds a little breathing room between images and text */
            }
            .fund-left {
              order: 2;
            }
          }
        `
      }} />

      {/* Added inline styles to remove border and reduce bottom spacing */}
      <div className="page-hero" style={{ borderBottom: 'none', paddingBottom: '10px', marginBottom: '0' }}>
        <ScrollReveal><span className="page-hero-head">Creator Fund</span></ScrollReveal>
      </div>

      {/* Added inline styles to remove border and reduce top spacing */}
      <section className="fund-section" id="fund" style={{ borderTop: 'none', paddingTop: '10px', marginTop: '0' }}>
        <div className="fund-inner">

          {/* Left Side: Content */}
          <div className="fund-left">
            <ScrollReveal delay={0.1}><h2>At Trendo, creators deserve more than views.</h2></ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p>The Creator Fund rewards creators for engagement, influence, and sales. Every week, top-performing creators receive rewards, visibility, and growth opportunities through the platform.</p>
            </ScrollReveal>

            <StaggerReveal className="fund-perks">
              {perks.map(({ title, desc }) => (
                <motion.div key={title} variants={staggerItem} className="fund-perk" style={{ marginBottom: '20px' }}>
                  <div className="fund-perk-text" style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    {/* Adjusted position: relative and top: -4px to nudge the dot upwards */}
                    <span style={{ fontSize: '1.5rem', lineHeight: '1', position: 'relative', top: '-4px' }}>•</span>
                    <div>
                      <h4 style={{ margin: '0 0 8px 0' }}>{title}</h4>
                      <p style={{ margin: 0 }}>{desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </StaggerReveal>

            <ScrollReveal delay={0.1}>
              <p
                style={{
                  fontFamily: 'Arial, sans-serif',
                  fontSize: 'clamp(16px, 4vw, 24px)', // responsive font
                  color: '#fff',
                  marginBottom: '24px',
                  marginTop: '20px',
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis', // overflow hole "..." dibe
                }}
              >
                Turn creativity into something bigger.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p
                style={{
                  fontFamily: 'Arial, sans-serif',
                  fontSize: 'clamp(14px, 3vw, 20px)', // responsive font
                  color: '#fff',
                  marginBottom: '24px',
                  marginTop: '20px',
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis', // overflow hole "..." dibe
                }}
              >
                Join the Creator Fund.
              </p>
            </ScrollReveal>
          </div>

          {/* Right Side: 2 Images Layout (Elo-melo/Staggered) */}
          <ScrollReveal variant={slideRight} delay={0.1} className="fund-right">
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
              height: '100%',
              padding: '40px 0'
            }}>

              {/* 1st Image */}
              <div style={{
                borderRadius: '5px',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                transform: 'translateY(-30px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
              }}>
                <img
                  src="/fund/1.jpeg"
                  alt="Creator Workspace"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', aspectRatio: '4/5' }}
                />
              </div>

              {/* 2nd Image */}
              <div style={{
                borderRadius: '5px',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                transform: 'translateY(40px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
              }}>
                <img
                  src="/fund/2.jpeg"
                  alt="Creator Planning"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', aspectRatio: '4/5' }}
                />
              </div>

            </div>
          </ScrollReveal>

        </div>
      </section>
    </PageTransition>
  )
}