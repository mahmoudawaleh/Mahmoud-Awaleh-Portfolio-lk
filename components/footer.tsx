import Link from "next/link"
import { Github, Instagram, Linkedin } from "lucide-react"

import { identity } from "@/lib/identity"

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const { organization, positioning, principles, links } = identity

const socialLinks = [
  { name: "GitHub", href: links.github, icon: Github },
  { name: "X", href: links.x, icon: XIcon },
  { name: "Instagram", href: links.instagram, icon: Instagram },
  { name: "LinkedIn", href: links.linkedin, icon: Linkedin },
]

const selectedLinks = [
  { name: "GitHub profile", href: links.github },
  { name: "M2 Creative & Consulting on GitHub", href: links.github_org },
  { name: "Kaltirsi / Dabshid", href: links.kaltirsi },
  { name: "Design portfolio 2021", href: links.portfolio },
]

export default function Footer() {
  return (
    <footer className="bg-[#171A1C] text-[#F8F3E3]">
      <div className="container mx-auto px-4 py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-sm font-bold text-[#D4AF37]">
                {organization.short_name}
              </span>
              <span className="text-lg font-semibold">{organization.name}</span>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/60">{positioning.line}</p>
            <p className="text-sm text-white/45">{organization.location}</p>
            <div className="flex gap-3">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${name} profile`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/65 transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[#D4AF37]">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li><Link className="hover:text-[#D4AF37]" href="/#about">About</Link></li>
              <li><Link className="hover:text-[#D4AF37]" href="/#work">Selected work</Link></li>
              <li><Link className="hover:text-[#D4AF37]" href="/portfolio">Portfolio index</Link></li>
              <li><Link className="hover:text-[#D4AF37]" href="/blog">Writing</Link></li>
              <li><Link className="hover:text-[#D4AF37]" href="/#services">Capabilities</Link></li>
              <li><Link className="hover:text-[#D4AF37]" href={links.contact}>Contact</Link></li>
              <li><Link className="hover:text-[#D4AF37]" href="/sitemap">Sitemap</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#D4AF37]">Selected links</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              {selectedLinks.map((link) => (
                <li key={link.href}>
                  <a className="hover:text-[#D4AF37]" href={link.href} target="_blank" rel="noreferrer">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-sm text-white/55">
            {principles[0]} <span className="text-[#D4AF37]">|</span> {principles[1]}
          </p>
          <div className="mt-4 flex flex-col gap-3 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
            <p>{organization.copyright}</p>
            <p className="flex flex-wrap items-center gap-4">
              <Link className="hover:text-[#D4AF37]" href="/sitemap">Sitemap</Link>
              <a className="hover:text-[#D4AF37]" href="/sitemap.xml">XML sitemap</a>
              <a className="hover:text-[#D4AF37]" href={links.identity}>Identity registry</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
