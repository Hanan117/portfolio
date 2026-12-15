export type Accent = {
  name: string
  hex: string
  glow: string
  grid: string
}

export const ACCENTS: Accent[] = [
  { name: 'Lime', hex: '#C6F432', glow: 'rgba(198,244,50,0.25)', grid: 'rgba(198,244,50,0.16)' },
  { name: 'Violet', hex: '#A78BFA', glow: 'rgba(167,139,250,0.25)', grid: 'rgba(167,139,250,0.16)' },
  { name: 'Sky', hex: '#5CCBFF', glow: 'rgba(92,203,255,0.25)', grid: 'rgba(92,203,255,0.16)' },
  { name: 'Coral', hex: '#FF7A59', glow: 'rgba(255,122,89,0.25)', grid: 'rgba(255,122,89,0.16)' },
  { name: 'Rose', hex: '#FF6FB5', glow: 'rgba(255,111,181,0.25)', grid: 'rgba(255,111,181,0.16)' },
]

export const DEFAULT_ACCENT = ACCENTS[0].hex
export const ACCENT_STORAGE_KEY = 'portfolio-accent'
