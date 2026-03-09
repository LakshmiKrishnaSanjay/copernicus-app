"use client"

import { useEffect, useRef, useState } from "react"
import Player from "@vimeo/player"

const FADE_MS = 300

interface SplashOverlayProps {
  onEnded: () => void
}

export default function SplashOverlay({ onEnded }: SplashOverlayProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [fading, setFading] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = "hidden"

    const iframe = iframeRef.current
    if (!iframe) return

    const player = new Player(iframe)

    const handleEnded = () => {
      // Fire callback immediately — before the visual fade
      // so showreel can start playing with zero gap
      onEnded()

      setFading(true)
      setTimeout(() => {
        setGone(true)
        document.body.style.overflow = ""
      }, FADE_MS)
    }

    player.on("ended", handleEnded)

    return () => {
      player.off("ended", handleEnded)
      document.body.style.overflow = ""
    }
  }, [onEnded])

  if (gone) return null

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "#0B0F12",
        opacity: fading ? 0 : 1,
        transition: `opacity ${FADE_MS}ms ease`,
        pointerEvents: fading ? "none" : "all",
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
          pointerEvents: "none",
        }}
      >
        <iframe
          ref={iframeRef}
          src="https://player.vimeo.com/video/1170621383?background=1&autoplay=1&loop=0&muted=1&title=0&byline=0&portrait=0&dnt=1"
          allow="autoplay; fullscreen"
          style={{
            width: "100%",
            height: "100%",
            border: "none",
            pointerEvents: "none",
          }}
          title="Copernicjs intro"
        />
      </div>
    </div>
  )
}
