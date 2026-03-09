"use client"

import { forwardRef, useEffect, useRef } from "react"

interface ShowreelHeroProps {
  introDone?: boolean
}

const ShowreelHero = forwardRef<HTMLIFrameElement, ShowreelHeroProps>(
  function ShowreelHero({ introDone = false }, iframeRef) {
    const scrollIndicatorRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
      const onScroll = () => {
        if (scrollIndicatorRef.current) {
          const opacity = Math.max(0, 1 - window.scrollY / 120)
          scrollIndicatorRef.current.style.opacity = String(opacity)
        }
      }
      window.addEventListener("scroll", onScroll, { passive: true })
      return () => window.removeEventListener("scroll", onScroll)
    }, [])

    return (
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100svh",
          overflow: "hidden",
          backgroundColor: "#0B0F12",
        }}
      >
        {/* Showreel iframe */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "max(100%, calc(100svh * 16 / 9))",
              height: "max(100svh, calc(100% * 9 / 16))",
            }}
          >
            <iframe
              ref={iframeRef as React.RefObject<HTMLIFrameElement>}
              src="https://player.vimeo.com/video/1170925868?background=1&autoplay=1&loop=1&muted=1&title=0&byline=0&portrait=0&dnt=1"
              allow="autoplay; fullscreen; picture-in-picture"
              style={{
                width: "100%",
                height: "100%",
                border: "none",
                pointerEvents: "none",
              }}
              title="Copernicjs showreel"
            />
          </div>
        </div>

        {/* Bond-style panel: sits over the video, lifts away when introDone */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 4,
            backgroundColor: "#0B0F12",
            // clip-path starts fully covering, animates to fully gone
            clipPath: introDone ? "inset(100% 0 0 0)" : "inset(0% 0 0 0)",
            transition: introDone
              ? "clip-path 1.1s cubic-bezier(0.76, 0, 0.24, 1) 0.05s"
              : "none",
            pointerEvents: "none",
          }}
        />

        {/* Decorative bottom gradient */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            background:
              "linear-gradient(to bottom, rgba(11,15,18,0.15) 0%, rgba(11,15,18,0) 40%, rgba(11,15,18,0.55) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Scroll indicator — fades up in after panel lifts */}
        <div
          ref={scrollIndicatorRef}
          style={{
            position: "absolute",
            bottom: "2.5rem",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            opacity: 0,
            animation: introDone
              ? "fade-up-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.8s forwards"
              : "none",
          }}
          aria-hidden="true"
        >
          <div
            style={{
              width: "1px",
              height: "48px",
              background: "rgba(229, 220, 210, 0.5)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "50%",
                background: "rgba(229, 220, 210, 0.9)",
                animation: "scrollLine 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite",
              }}
            />
          </div>
          <span
            style={{
              color: "rgba(229, 220, 210, 0.55)",
              fontSize: "9px",
              letterSpacing: "0.22em",
              fontFamily: "inherit",
              fontWeight: 400,
            }}
          >
            SCROLL
          </span>
        </div>
      </section>
    )
  }
)

export default ShowreelHero
