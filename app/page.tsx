"use client"

import { useState, Fragment } from "react"
import { Navbar } from "@/components/navbar"
import ClientsMarquee from "@/components/clients-marquee"
import HomeShell from "@/components/home-shell"
import WordmarkLoop from "@/components/wordmark-loop"
import PortfolioCarousel from "@/components/portfolio-carousel"
import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation"

const contentSections = [
  {
    id: undefined,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/heroslide-OadTmvTUzSceKzaXW0SiAkFAi11QhU.jpg",
    alt: "Hero section: We are copernicjs — We craft brands that aren't just seen, but experienced",
    animClass: "scroll-fade-in",
    strength: 60,
  },
  {
    id: "studios",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/studio%20section-lWP9YELrd7BlYUtrycWmcjRMqKed53.jpg",
    alt: "Studio section: Copernicus full service brand studio overview with services ticker",
    animClass: "scroll-scale-up",
    strength: 80,
  },
]

const footerSection = {
  id: "contact",
  src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/footer%20section-DUmWrUHQkfQDaYYlmNwJvPV1o4kEbH.jpg",
  alt: "Footer section: Office locations, CTA, and copyright",
  animClass: "scroll-fade-up",
  strength: 50,
}

type SectionData = {
  id?: string
  src: string
  alt: string
  animClass: string
  strength: number
}

/**
 * ParallaxSection — two-layer pattern:
 * outer <section> carries the IntersectionObserver reveal class
 * inner .parallax-wrapper has overflow:hidden and the parallax wrapperRef
 * the <img> carries the imgRef and receives translateY from the hook
 */
function ParallaxSection({ section }: { section: SectionData }) {
  const revealRef = useScrollAnimation<HTMLElement>({ threshold: 0.04, rootMargin: "0px 0px -20px 0px" })
  const [wrapperRef, imgRef] = useParallax<HTMLDivElement>(section.strength)

  return (
    <section
      ref={revealRef}
      id={section.id}
      className={section.animClass}
      style={{ display: "block", margin: 0, padding: 0, lineHeight: 0, fontSize: 0 }}
    >
      <div
        ref={wrapperRef as React.RefObject<HTMLDivElement>}
        className="parallax-wrapper"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef as React.RefObject<HTMLImageElement>}
          src={section.src}
          alt={section.alt}
        />
      </div>
    </section>
  )
}

export default function Home() {
  const [headerHeight, setHeaderHeight] = useState(72)
  const [introDone, setIntroDone] = useState(false)

  return (
    <>
      <Navbar onHeightChange={setHeaderHeight} introDone={introDone} />
      <HomeShell headerHeight={headerHeight} onIntroDone={() => setIntroDone(true)}>
        {contentSections.map((section, index) => (
          <Fragment key={index}>
            <ParallaxSection section={section} />
            {section.id === "studios" && (
              <>
                <div className="section-gap" aria-hidden="true" />
                <WordmarkLoop />
                <div className="section-gap" aria-hidden="true" />
                <PortfolioCarousel />
              </>
            )}
          </Fragment>
        ))}
        <ClientsMarquee />
        <ParallaxSection section={footerSection} />
      </HomeShell>
    </>
  )
}
