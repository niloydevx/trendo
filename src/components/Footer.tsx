'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ScrollReveal, StaggerReveal, staggerItem } from './motion'

const links = [
  { href: '/paws', label: 'For The Paws' },
  { href: '/policies', label: 'Terms & Policies' },
]

export default function Footer() {
  return (
    <footer>
      <StaggerReveal className="footer-links">
        {links.map(({ href, label }) => (
          <motion.div key={href} variants={staggerItem}>
            <Link href={href}>{label}</Link>
          </motion.div>
        ))}
      </StaggerReveal>
      <ScrollReveal delay={0.1}>
        <div className="footer-big">trendo</div>
      </ScrollReveal>
      <ScrollReveal delay={0.2}>
        <p className="footer-copy">© trendo — Scroll. Discover. Shop.</p>
      </ScrollReveal>
    </footer>
  )
}
