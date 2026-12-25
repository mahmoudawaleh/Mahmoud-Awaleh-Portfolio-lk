"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  CoverDeck,
  type CoverFlowHandle,
  type CoverFlowItem,
  type CoverFlowRenderImageContext,
} from "@/components/ui/cover-deck"

type CoverArt = {
  from: string
  to: string
  label: string
  index: string
  meta: string
}

type Cover = CoverFlowItem & { art: CoverArt }

const COVERS: Cover[] = [
  {
    id: "id-card-guidelines",
    title: "Employment ID-Card Guidelines",
    subtitle: "Civil Service Commission · Identity manual",
    imageSrc: "/images/portfolio/id-card-guidelines.png",
    imageAlt: "Employment ID-Card Guidelines manual designed for the Civil Service Commission",
    art: { from: "#1F7A3D", to: "#0B2416", label: "Identity", index: "01", meta: "Manual" },
  },
  {
    id: "constitution-of-somaliland",
    title: "Constitution of Somaliland",
    subtitle: "Book design · Dastuurka Jamhuuriyadda",
    imageSrc: "/images/portfolio/constitution-design.jpeg",
    imageAlt: "Red and green hardcover editions of the Somaliland constitution",
    art: { from: "#8E1B1B", to: "#1A0A0A", label: "Editorial", index: "02", meta: "2001" },
  },
  {
    id: "cim-presidential-special-force",
    title: "Presidential Special Force (CIM)",
    subtitle: "Insignia & heraldry · Ciidanka Ilaalada Madaxtooyada",
    imageSrc: "/images/cim/cim-logo-main.png",
    imageAlt: "Gold, red and black CIM Presidential Special Force crest",
    art: { from: "#8A6A1F", to: "#171006", label: "Insignia", index: "03", meta: "CIM" },
  },
  {
    id: "csc-annual-report-2022",
    title: "CSC Annual Report 2022",
    subtitle: "Civil Service Commission · Publication",
    imageSrc: "/images/portfolio/csc-annual-report.png",
    imageAlt: "Mockup of the 2022 Civil Service Commission annual report cover",
    art: { from: "#2E7D32", to: "#0D2411", label: "Publication", index: "04", meta: "2022" },
  },
  {
    id: "csc-magazine-2023",
    title: "CSC Magazine",
    subtitle: "Cover & editorial system · 2023",
    imageSrc: "/images/magazines/csc-q3-2023.png",
    imageAlt: "CSC Magazine cover with the Civil Service Commission masthead",
    art: { from: "#1F6B3A", to: "#0C1F14", label: "Magazine", index: "05", meta: "2023" },
  },
  {
    id: "csc-brand-system",
    title: "CSC Brand System",
    subtitle: "Institutional identity · Reports & collateral",
    imageSrc: "/images/portfolio/csc-branding-system.jpeg",
    imageAlt: "Annual report mockups showing the Civil Service Commission brand system",
    art: { from: "#16402F", to: "#06120C", label: "Brand", index: "06", meta: "CSC" },
  },
  {
    id: "landnest-office-signage",
    title: "LandNest Office Signage",
    subtitle: "LandNest General Trading · Environmental branding",
    imageSrc: "/images/portfolio/landnest-office-signage.png",
    imageAlt: "LandNest General Trading reception wall with dimensional lettering",
    art: { from: "#2B2118", to: "#0A0A0C", label: "Environment", index: "07", meta: "Signage" },
  },
]

const pad = (value: number) => String(value).padStart(2, "0")

function Sleeve({ item, style, priority }: { item: Cover; style: React.CSSProperties; priority: boolean }) {
  const { art } = item
  return (
    <div
      style={{
        ...style,
        position: "relative",
        background: `linear-gradient(150deg, ${art.from} 0%, ${art.to} 100%)`,
      }}
    >
      <img
        src={item.imageSrc}
        alt=""
        draggable={false}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "saturate(0.96) contrast(1.02)",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(9,9,11,0.72) 0%, rgba(9,9,11,0) 24%, rgba(9,9,11,0) 66%, rgba(9,9,11,0.84) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "7%",
          left: "7%",
          right: "7%",
          display: "flex",
          justifyContent: "space-between",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#F4F4F5",
          textShadow: "0 1px 2px rgba(0,0,0,0.45)",
        }}
      >
        <span>{art.label}</span>
        <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 500, color: "#D4AF37" }}>{art.index}</span>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "7%", right: "7%", bottom: "6%" }}>
        <div style={{ height: 1, background: "rgba(212,175,55,0.6)", marginBottom: 8 }} />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(244,244,245,0.86)",
          }}
        >
          <span>M2 · Archive</span>
          <span>{art.meta}</span>
        </div>
      </div>
    </div>
  )
}

const arrowButtonClass =
  "inline-flex size-11 items-center justify-center rounded-md border border-border bg-transparent text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95"

export default function CoverDeckSection() {
  const [active, setActive] = React.useState(0)
  const [playing, setPlaying] = React.useState(true)
  const deck = React.useRef<CoverFlowHandle>(null)
  const total = COVERS.length

  const renderImage = React.useCallback(
    (item: CoverFlowItem, context: CoverFlowRenderImageContext) => (
      <Sleeve item={item as Cover} style={context.style} priority={context.priority} />
    ),
    [],
  )

  return (
    <section
      id="covers"
      aria-labelledby="covers-title"
      className="relative overflow-hidden border-t border-border bg-background py-20 text-foreground sm:py-24"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                <span className="h-px w-8 bg-primary" aria-hidden="true" />
                Selected covers
              </div>
              <h2
                id="covers-title"
                className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                The work, <span className="text-primary">cover to cover</span>.
              </h2>
              <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-muted-foreground">
                Identity documents, publications and institutional brand systems designed for Somaliland&apos;s public
                institutions — presented as a deck of covers you can flip through.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="mr-1 text-sm tabular-nums tracking-wider text-muted-foreground" aria-hidden="true">
                {pad(active + 1)}
                <span className="mx-1 text-muted-foreground/50">/</span>
                {pad(total)}
              </div>
              <button type="button" className={arrowButtonClass} aria-label="Previous cover" onClick={() => deck.current?.prev()}>
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button type="button" className={arrowButtonClass} aria-label="Next cover" onClick={() => deck.current?.next()}>
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                className={arrowButtonClass}
                aria-label="Automatic cover rotation"
                aria-pressed={playing}
                onClick={() => setPlaying((value) => !value)}
              >
                {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div className="mt-10 sm:mt-14">
            <CoverDeck
              ref={deck}
              items={COVERS}
              index={active}
              onIndexChange={setActive}
              loop
              showTitle
              showHint
              reflectionOpacity={0.22}
              renderImage={renderImage}
              autoplay={playing}
              aria-label="Selected work covers"
            />
          </div>

          <div className="mt-6 flex flex-col items-center gap-4">
            <div role="group" aria-label="Choose a cover" className="flex items-center justify-center">
              {COVERS.map((item, position) => {
                const isActive = position === active
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(position)}
                    aria-label={`Show cover ${position + 1}: ${item.title}`}
                    aria-current={isActive ? "true" : undefined}
                    className="rounded-sm px-1 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "block h-0.5 rounded-full transition-all duration-300",
                        isActive ? "w-10 bg-primary" : "w-[18px] bg-muted-foreground/30 hover:bg-muted-foreground/60",
                      )}
                    />
                  </button>
                )
              })}
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Browse the full portfolio
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
