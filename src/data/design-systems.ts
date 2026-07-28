export interface DesignSystem {
  id: string
  name: string
  tagline: string
  philosophy: string
  paper: string
  displayFace: string
  bodyFace: string
  accent: string
  borders: string
  shadows: string
  tokenFile: string
}

export const designSystems: DesignSystem[] = [
  {
    id: 'minimalist',
    name: 'Minimalist',
    tagline: 'Restraint, whitespace, quiet confidence',
    philosophy: 'Less, but better. Every element earns its place. Whitespace is not empty — it is the design. Color appears as a whisper, never a shout. Typography carries the full weight of communication.',
    paper: 'oklch(98% 0.005 250)',
    displayFace: 'Geist 600',
    bodyFace: 'Geist 400',
    accent: 'Single cool hue, <3% coverage',
    borders: 'Hairline 1px',
    shadows: 'None',
    tokenFile: 'minimalist.css',
  },
  {
    id: 'maximalist',
    name: 'Maximalist',
    tagline: 'Loud, layered, more-is-more',
    philosophy: 'Abundance as aesthetic. Every surface carries weight, pattern, or color. Duo-tone energy — mustard and oxblood — creates visual tension. Hard-offset shadows declare presence. Typography is oversized and unapologetic.',
    paper: 'oklch(96% 0.02 85)',
    displayFace: 'Bricolage Grotesque 800',
    bodyFace: 'Geist 400',
    accent: 'Duo-tone (mustard + oxblood)',
    borders: '2px solid',
    shadows: 'Hard offset 4px',
    tokenFile: 'maximalist.css',
  },
  {
    id: 'neobrutalism',
    name: 'Neobrutalism',
    tagline: 'Raw, honest, anti-polish',
    philosophy: 'The interface refuses to hide its construction. Thick borders, hard shadows, zero border-radius. Color is saturated and unapologetic. The aesthetic says: this was built, not decorated. Function is the ornament.',
    paper: 'oklch(97% 0.01 90)',
    displayFace: 'Space Grotesk 700',
    bodyFace: 'Space Grotesk 400',
    accent: 'Saturated single hue (green)',
    borders: '3px solid black',
    shadows: 'Hard 6px offset',
    tokenFile: 'neobrutalism.css',
  },
  {
    id: 'editorial',
    name: 'Editorial',
    tagline: 'Print discipline, typographic craft',
    philosophy: 'The screen as broadsheet. Hairline rules, generous whitespace, asymmetric columns. A distinctive serif display face paired with a reading serif body. Color is warm and restrained — the accent appears like a red pen mark on proof paper.',
    paper: 'oklch(96% 0.012 80)',
    displayFace: 'Fraunces 600',
    bodyFace: 'Newsreader 400',
    accent: 'Warm single hue (terracotta)',
    borders: 'Hairline + double rules',
    shadows: 'None',
    tokenFile: 'editorial.css',
  },
  {
    id: 'atmospheric',
    name: 'Atmospheric',
    tagline: 'Dark, moody, ambient',
    philosophy: 'The interface as a dimly lit room. Deep blue-black surfaces, phosphor-green accents that glow like terminal text. Translucent borders suggest depth without demanding attention. Motion is slow, ambient, breathing.',
    paper: 'oklch(14% 0.01 260)',
    displayFace: 'Geist 600',
    bodyFace: 'Geist 350',
    accent: 'Phosphor green (glow)',
    borders: '1px translucent',
    shadows: 'Glow (subtle)',
    tokenFile: 'atmospheric.css',
  },
  {
    id: 'playful',
    name: 'Playful',
    tagline: 'Warm, rounded, friendly',
    philosophy: 'Interfaces that smile. Generous border-radius, soft diffused shadows, warm coral and amber accents. Typography is approachable — a rounded grotesque display over a clean sans body. Motion has personality without being distracting.',
    paper: 'oklch(97% 0.015 60)',
    displayFace: 'Bricolage Grotesque 500',
    bodyFace: 'Geist 400',
    accent: 'Warm multi (coral, amber)',
    borders: '2px rounded',
    shadows: 'Soft diffused',
    tokenFile: 'playful.css',
  },
]

export function getSystemById(id: string): DesignSystem | undefined {
  return designSystems.find((s) => s.id === id)
}
