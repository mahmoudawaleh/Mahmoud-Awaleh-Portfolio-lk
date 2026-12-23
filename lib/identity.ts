import registry from "@/m2-identity.json"

export type M2Identity = {
  version: string
  updated: string
  organization: {
    name: string
    short_name: string
    founder: string
    founder_title: string
    location: string
    country: string
    copyright: string
    description: string
    master_description: string
  }
  positioning: {
    primary: string
    secondary: string
    tertiary: string
    line: string
  }
  principles: string[]
  links: {
    website: string
    identity: string
    github: string
    github_org: string
    linkedin: string
    x: string
    facebook: string
    instagram: string
    portfolio: string
    kaltirsi: string
    contact: string
  }
  brand: {
    green: string
    red: string
    gold: string
    sovereign_green: string
    sovereign_gold: string
    sovereign_red: string
  }
  typography: {
    headings: string
    body: string
    arabic: string
  }
  standards: {
    statuses: string[]
    truth_levels: string[]
  }
}

export const identity: M2Identity = registry

export const organization = identity.organization
export const positioning = identity.positioning
export const principles = identity.principles
export const links = identity.links

export const motto = principles.slice(0, 2).join("  ")
