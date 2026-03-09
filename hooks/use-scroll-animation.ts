"use client"

import { useEffect, useRef, useCallback } from "react"

interface UseScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

export function useScrollAnimation<T extends HTMLElement = HTMLElement>(
  options: UseScrollAnimationOptions = {}
) {
  const { threshold = 0.08, rootMargin = "0px 0px -40px 0px", once = true } = options
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-visible")
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            entry.target.classList.remove("scroll-visible")
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return ref
}

/**
 * useParallax — attaches a scroll listener that drives a translateY offset
 * on the image element proportional to how far the wrapper has scrolled
 * through the viewport. The wrapper itself must have overflow: hidden.
 *
 * strength: total px of travel (image moves this many px top→bottom)
 * Recommended: 60–100 for full-width images
 */
export function useParallax<T extends HTMLElement = HTMLElement>(
  strength: number = 70
): [React.RefObject<T>, React.RefObject<HTMLElement>] {
  const wrapperRef = useRef<T>(null)
  const imgRef = useRef<HTMLElement>(null)
  const rafId = useRef<number | null>(null)

  const tick = useCallback(() => {
    const el = wrapperRef.current
    const img = imgRef.current
    if (!el || !img) return

    const rect = el.getBoundingClientRect()
    const viewH = window.innerHeight
    // 0 = bottom of section aligns with top of viewport
    // 1 = top of section aligns with bottom of viewport
    const progress = 1 - (rect.bottom / (viewH + rect.height))
    const clamped = Math.max(0, Math.min(1, progress))
    // Starts slightly low (positive offset), ends slightly high (negative)
    const offset = (clamped - 0.5) * strength
    img.style.transform = `translateY(${offset}px)`
    rafId.current = null
  }, [strength])

  const handleScroll = useCallback(() => {
    if (rafId.current !== null) return
    rafId.current = requestAnimationFrame(tick)
  }, [tick])

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll, { passive: true })
    tick() // set initial position
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [handleScroll, tick])

  return [wrapperRef, imgRef]
}
