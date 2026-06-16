'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

const PLAY_STORE_ICON = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 0 1 0 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z'/%3E%3C/svg%3E`
const PLAY_STORE_ICON_BLACK = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='black'%3E%3Cpath d='M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 0 1 0 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z'/%3E%3C/svg%3E`

const navLinks = [
  { href: '/origin', label: 'ORIGIN', num: '02' },
  { href: '/buzz', label: 'BUZZ', num: '03' },
  { href: '/shop', label: 'SHOP THE LOOK', num: '04' },
  { href: '/fund', label: 'CREATOR FUND', num: '05' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <motion.nav
        id="navbar"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={scrolled ? 'scrolled' : ''}
      >
        <Link href="/" className="nav-logo">trendo</Link>

        <div className="nav-center">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={pathname === href ? 'active' : ''}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="nav-right desktop-only">
          <a href="#" target="_blank" className="btn-pill play-store-btn">
            <img src={PLAY_STORE_ICON} alt="Play Store" className="btn-icon" />
            GET THE APP
          </a>
        </div>

        <button
          className={`hamburger${menuOpen ? ' active' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu active"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="menu-pill">
              <Link href="/" className={`menu-link${pathname === '/' ? ' active' : ''}`}>
                <span>01</span> trendo
              </Link>
              {navLinks.map(({ href, label, num }) => (
                <Link
                  key={href}
                  href={href}
                  className={`menu-link${pathname === href ? ' active' : ''}`}
                >
                  <span>{num}</span> {label.charAt(0) + label.slice(1).toLowerCase()}
                </Link>
              ))}
            </div>
            <div className="mobile-footer">
              <a href="#" target="_blank" className="mobile-dl-btn">
                <img src={PLAY_STORE_ICON_BLACK} alt="" />
                GET THE APP
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
