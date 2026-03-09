"use client"

import Image from "next/image"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const logos = [
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-znHzZShvRW28UQfagkDV7nkyEjS1na.png", alt: "Nestle" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-4qq42WZ9Cu5YjYw7jzlcjZBFXCYLU4.png", alt: "L'Oreal" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-TixBnO37NG0RD68sIdAVJQUeEfT687.png", alt: "Honda" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-8coJyqktQd47deQtuzzrT75Nqbol0u.png", alt: "Emarat" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-yUTXTRAT95Y5uQyP7sgoQ21F9v9syt.png", alt: "Agthia" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-RkPFUi8IV5yW6FytlFBLtLJw0ELbW0.png", alt: "Nivea" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-WGiGV9BTOrP788MUcABaA5WJ6qAWLU.png", alt: "Unilever" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8-54K5mzXcL2lI2IS1RUAPbVLSiwGaA0.png", alt: "Coca-Cola" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/16-dZlFThWnxbBDiJvnYpPMfFTomt25Ww.png", alt: "Bakeria" },
]

// Duplicate for seamless infinite loop
const allLogos = [...logos, ...logos]

export default function ClientsMarquee() {
  const ref = useScrollAnimation<HTMLElement>({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      aria-label="Our clients"
      style={{ backgroundColor: "#0b0f12" }}
      className="scroll-fade-up w-full py-16 md:py-24 overflow-hidden"
    >
      {/* Track wrapper — masks edges with fade */}
      <div className="relative">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 h-full w-24 md:w-40 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to right, #0b0f12 0%, transparent 100%)",
          }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 h-full w-24 md:w-40 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to left, #0b0f12 0%, transparent 100%)",
          }}
        />

        {/* Scrolling track */}
        <div className="overflow-hidden">
          <div className="marquee-track flex items-center gap-12 md:gap-20 w-max">
            {allLogos.map((logo, i) => (
              <div
                key={i}
                className="marquee-item flex-shrink-0 flex items-center justify-center"
                style={{ width: 120, height: 60 }}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={120}
                  height={60}
                  className="object-contain w-full h-full"
                  style={{
                    filter: "invert(1) brightness(1)",
                    opacity: 0.75,
                    transition: "opacity 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLImageElement).style.opacity = "1"
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLImageElement).style.opacity = "0.75"
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
