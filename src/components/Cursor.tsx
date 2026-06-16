'use client'

import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursorDot = dotRef.current
    const cursorRing = ringRef.current
    if (!cursorDot || !cursorRing) return

    let mx = 0, my = 0, rx = 0, ry = 0

    const handleMouseMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      cursorDot.style.left = mx + 'px'
      cursorDot.style.top = my + 'px'
    }

    function animCursor() {
      rx += (mx - rx) * 0.15
      ry += (my - ry) * 0.15
      if (cursorRing) {
        cursorRing.style.left = rx + 'px'
        cursorRing.style.top = ry + 'px'
      }
      requestAnimationFrame(animCursor)
    }
    animCursor()

    document.addEventListener('mousemove', handleMouseMove)

    const hoverEls = document.querySelectorAll(
      'a, button, .cta-btn-large, .feat-card, .buzz-card, .shop-video-card, .built-card, .fund-perk'
    )
    const onEnter = () => {
      if (!cursorRing) return
      cursorRing.style.width = '60px'
      cursorRing.style.height = '60px'
      cursorRing.style.background = 'rgba(255,255,255,0.05)'
      cursorRing.style.borderColor = 'rgba(255,255,255,0.8)'
    }
    const onLeave = () => {
      if (!cursorRing) return
      cursorRing.style.width = '40px'
      cursorRing.style.height = '40px'
      cursorRing.style.background = 'transparent'
      cursorRing.style.borderColor = 'rgba(255,255,255,0.3)'
    }
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      hoverEls.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  )
}
