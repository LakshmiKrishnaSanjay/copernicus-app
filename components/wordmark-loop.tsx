"use client"

import { useEffect, useRef } from "react"

export default function WordmarkLoop() {
  const sectionRef = useRef<HTMLElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current
      const iframe = iframeRef.current
      if (!el || !iframe) return
      const rect = el.getBoundingClientRect()
      const viewH = window.innerHeight
      const progress = (viewH - rect.top) / (viewH + rect.height)
      const clamped = Math.max(0, Math.min(1, progress))
      // Subtle upward drift as user scrolls through — cinematic parallax
      const offset = (clamped - 0.5) * 60
      iframe.style.transform = `translate(-50%, calc(-50% + ${offset}px))`
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-hidden="true"
      style={{
        backgroundColor: "#0b0f12",
        width: "100vw",
        position: "relative",
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
        padding: 0,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "clamp(240px, 55vh, 600px)",
          overflow: "hidden",
        }}
      >
        <iframe
          ref={iframeRef}
          src="https://player.vimeo.com/video/1170623242?background=1&autoplay=1&loop=1&muted=1&title=0&byline=0&portrait=0&dnt=1"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "120vw",
            height: "120vh",
            minWidth: "100%",
            minHeight: "100%",
            transform: "translate(-50%, -50%)",
            border: "none",
            pointerEvents: "none",
            willChange: "transform",
          }}
          title="Copernicjs wordmark animation"
        />

        {/* Top/bottom page-tone fade */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to bottom, #0b0f12 0%, transparent 14%, transparent 86%, #0b0f12 100%)`,
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      </div>
    </section>
  )
}

