"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, ExternalLink } from "lucide-react"
import Image from "next/image"

import { identity } from "@/lib/identity"

const { organization, positioning, principles, links } = identity
const motto = `${principles[0]}  ${principles[1]}`

export default function Hero() {
  const handleContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 bg-[#09090B] pb-20 pt-14 text-[#F4F4F5] sm:pb-24 sm:pt-20"
    >
      <div className="container relative mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <div className="space-y-5">
              <p className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                <span className="h-px w-8 bg-[#D4AF37]" />
                {organization.name} · Independent practice
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                {organization.founder}
                <span className="mt-4 block text-lg font-medium leading-snug tracking-normal text-[#D4AF37] sm:text-xl lg:text-2xl">
                  {positioning.line}
                </span>
              </h1>
              <p className="max-w-xl text-xs font-medium uppercase leading-6 tracking-[0.16em] text-white/55">
                {motto}
              </p>
              <p className="max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                I design and build digital systems that turn institutional knowledge, public services, and complex ideas into usable, trustworthy infrastructure.
              </p>
              <p className="text-sm text-white/50">{organization.location}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="bg-[#D4AF37] text-[#171A1C] hover:bg-[#E2C45D]" onClick={handleContact}>
                Discuss a project <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 bg-white/[0.04] text-white hover:bg-white/10 hover:text-white"
                onClick={() => window.open(links.github, "_blank", "noopener,noreferrer")}
              >
                Explore GitHub <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-sm font-semibold text-[#D4AF37]">Governance</p>
                <p className="mt-1 text-xs leading-5 text-white/55">Institutional systems</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#D4AF37]">Technology</p>
                <p className="mt-1 text-xs leading-5 text-white/55">Digital infrastructure</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#D4AF37]">Assurance</p>
                <p className="mt-1 text-xs leading-5 text-white/55">Quality and trust</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-3">
              <Image
                src="/images/mahmoud-formal.jpg"
                alt={`Portrait of ${organization.founder}`}
                width={960}
                height={950}
                className="h-auto w-full rounded-[1.5rem] object-cover"
                priority
              />
              <div className="px-3 pb-3 pt-5">
                <p className="text-lg font-semibold text-white">{organization.name}</p>
                <p className="mt-1 text-sm leading-6 text-white/55">{positioning.line}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
