"use client"

import { useState, useCallback } from "react"
import SplashOverlay from "@/components/splash-overlay"
import ShowreelHero from "@/components/showreel-hero"

interface HomeShellProps {
  children: React.ReactNode
  headerHeight: number
  onIntroDone?: () => void
}

export default function HomeShell({ children, headerHeight, onIntroDone }: HomeShellProps) {
  const [introDone, setIntroDone] = useState(false)

  const handleIntroEnded = useCallback(() => {
    setIntroDone(true)
    onIntroDone?.()
  }, [onIntroDone])

  return (
    <>
      <SplashOverlay onEnded={handleIntroEnded} />

      <main
        style={{
          backgroundColor: "#0B1218",
          margin: 0,
          padding: 0,
          paddingTop: `${headerHeight}px`,
          display: "block",
          overflowX: "hidden",
        }}
      >
        {/* Showreel always mounted — plays behind intro, revealed on introDone */}
        <ShowreelHero introDone={introDone} />

        {/* Page content — fades in after intro */}
        <div
          style={{
            visibility: introDone ? "visible" : "hidden",
            opacity: introDone ? 1 : 0,
            transition: introDone ? "opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.2s" : "none",
          }}
        >
          {children}
        </div>
      </main>
    </>
  )
}
