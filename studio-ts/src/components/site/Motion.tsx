'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Light motion (Jeff, December 28): sections fade up as they scroll into view
 * (`data-reveal`), and opening photos drift slightly slower than the page
 * (`data-parallax`). Nothing moves for visitors who ask their device to
 * reduce motion, and without JavaScript everything simply shows.
 */
export function Motion() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    root.classList.add('motion-ok')

    const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    reveals.forEach((el) => observer.observe(el))

    const photos = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    let frame = 0
    const update = () => {
      frame = 0
      for (const photo of photos) {
        const box = photo.parentElement?.getBoundingClientRect()
        if (!box || box.bottom < 0 || box.top > window.innerHeight) continue
        const offset = Math.max(0, -box.top) * 0.08
        photo.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.12)`
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    if (photos.length) {
      update()
      window.addEventListener('scroll', onScroll, { passive: true })
    }

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [pathname])

  return null
}
