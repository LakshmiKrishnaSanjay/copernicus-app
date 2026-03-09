"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation"

const portfolioSlides = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Profile-vKZFPWM7xc7Nv1f3jUh9tw1bhEuc6w.jpg",
    alt: "Bakeria Rebranding — F&B Brand Identity",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Profile5-553Yzq2zp7CZTOIEsGI9hBO5Tk4fqR.jpg",
    alt: "Neo Digital Hub — Brand Identity & Digital Services",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Profile3-s9GKwm3cF9Tr4Hvcb0gUOHX7OZwoQj.jpg",
    alt: "AutoVertex (Emarat) — Automotive Branding",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Profile6-jhS2F4kd8NVpXE2mMARCiajOjdlrjW.jpg",
    alt: "Yu Resort — Hospitality Brand Identity",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Profile2-Ma7n6EsX2LiiZ7VIwokxGXMJcrf2YC.jpg",
    alt: "Lorenz Crunchips — Brand Adaptation",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Profile8-90l1vgN19K9VXvZv5tcRyknfdtonhl.jpg",
    alt: "FastTrack — Automotive Service Branding",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Profile4-5CCDhqlu1SX5TESemE2NlGl2jFQK31.jpg",
    alt: "YU Taekwondo — Sports Brand Identity",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Profile7-I3TPRwuOONeJtc5UHRe3MBjuYOuM8x.jpg",
    alt: "Vivo — Electronics Brand Adaptation",
  },
]

// Duplicate first & last for infinite loop illusion
// [last, ...all, first] so we can slide beyond edges then snap
const extendedSlides = [
  portfolioSlides[portfolioSlides.length - 1],
  ...portfolioSlides,
  portfolioSlides[0],
]

export default function PortfolioCarousel() {
  // Track index offset by 1 because of the prepended clone
  const [trackIndex, setTrackIndex] = useState(1)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const revealRef = useScrollAnimation<HTMLElement>({ threshold: 0.04, rootMargin: "0px 0px -20px 0px" })
  const [wrapperRef] = useParallax<HTMLDivElement>(80)

  // Real index (0-based, within original slides)
  const realIndex = ((trackIndex - 1 + portfolioSlides.length) % portfolioSlides.length)

  const goTo = useCallback(
    (direction: "left" | "right") => {
      if (isTransitioning) return
      setIsTransitioning(true)
      setTrackIndex((prev) =>
        direction === "right" ? prev + 1 : prev - 1
      )
    },
    [isTransitioning]
  )

  // After transition ends, silently snap if we hit a clone
  const handleTransitionEnd = useCallback(() => {
    setIsTransitioning(false)
    const track = trackRef.current
    if (!track) return

    if (trackIndex === 0) {
      // We slid to the prepended last clone — snap to real last
      track.style.transition = "none"
      setTrackIndex(portfolioSlides.length)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (trackRef.current) trackRef.current.style.transition = ""
        })
      })
    } else if (trackIndex === extendedSlides.length - 1) {
      // We slid to the appended first clone — snap to real first
      track.style.transition = "none"
      setTrackIndex(1)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (trackRef.current) trackRef.current.style.transition = ""
        })
      })
    }
  }, [trackIndex])

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goTo("left")
      if (e.key === "ArrowRight") goTo("right")
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [goTo])

  const arrowStyle = (visible: boolean): React.CSSProperties => ({
    position: "absolute",
    top: "50%",
    transform: `translateY(-50%) scale(${visible ? 1 : 0.85})`,
    width: "clamp(40px, 5vw, 56px)",
    height: "clamp(40px, 5vw, 56px)",
    borderRadius: "50%",
    backgroundColor: "rgba(229, 220, 210, 0.9)",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    color: "#0b0f12",
    opacity: visible ? 1 : 0,
    pointerEvents: visible ? "auto" : "none",
    transition:
      "opacity 0.3s cubic-bezier(0.22,1,0.36,1), transform 0.3s cubic-bezier(0.22,1,0.36,1)",
  })

  return (
    <section
      ref={revealRef}
      id="works"
      className="scroll-scale-up stagger-2"
      style={{
        display: "block",
        margin: 0,
        padding: 0,
        lineHeight: 0,
        fontSize: 0,
        position: "relative",
        overflow: "hidden",
        maxWidth: "100vw",
      }}
    >
      <div
        ref={wrapperRef as React.RefObject<HTMLDivElement>}
        style={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
        }}
      >
        {/* Horizontal track — all slides side by side */}
        <div
          ref={trackRef}
          onTransitionEnd={handleTransitionEnd}
          style={{
            display: "flex",
            width: `${extendedSlides.length * 100}%`,
            transform: `translateX(-${(trackIndex / extendedSlides.length) * 100}%)`,
            transition: isTransitioning
              ? "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
          }}
        >
          {extendedSlides.map((slide, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={slide.src}
              alt={slide.alt}
              draggable={false}
              style={{
                display: "block",
                width: `${100 / extendedSlides.length}%`,
                height: "auto",
                flexShrink: 0,
                userSelect: "none",
              }}
            />
          ))}
        </div>
      </div>

      {/* Left hover zone */}
      <div
        onMouseEnter={() => setShowLeftArrow(true)}
        onMouseLeave={() => setShowLeftArrow(false)}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "15%",
          height: "100%",
          zIndex: 9,
          cursor: showLeftArrow ? "pointer" : "default",
        }}
        onClick={() => goTo("left")}
      >
        <button
          aria-label="Previous portfolio item"
          style={{
            ...arrowStyle(showLeftArrow),
            left: "clamp(16px, 2.5vw, 36px)",
          }}
          tabIndex={-1}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      </div>

      {/* Right hover zone */}
      <div
        onMouseEnter={() => setShowRightArrow(true)}
        onMouseLeave={() => setShowRightArrow(false)}
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "15%",
          height: "100%",
          zIndex: 9,
          cursor: showRightArrow ? "pointer" : "default",
        }}
        onClick={() => goTo("right")}
      >
        <button
          aria-label="Next portfolio item"
          style={{
            ...arrowStyle(showRightArrow),
            right: "clamp(16px, 2.5vw, 36px)",
          }}
          tabIndex={-1}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Slide counter */}
      <div
        style={{
          position: "absolute",
          bottom: "clamp(20px, 4vh, 48px)",
          left: "50%",
          transform: "translateX(-50%)",
          backgroundColor: "rgba(11, 15, 18, 0.88)",
          backdropFilter: "blur(8px)",
          padding: "8px 20px",
          borderRadius: "24px",
          border: "1px solid rgba(229, 220, 210, 0.15)",
          zIndex: 10,
          fontSize: "13px",
          fontWeight: 500,
          letterSpacing: "0.05em",
          color: "#E5DCD2",
        }}
      >
        {realIndex + 1} / {portfolioSlides.length}
      </div>
    </section>
  )
}
