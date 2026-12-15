'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { ACCENTS, ACCENT_STORAGE_KEY, DEFAULT_ACCENT } from '@/lib/theme'

type ThemeContextValue = {
  accent: string
  setAccent: (hex: string) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  accent: DEFAULT_ACCENT,
  setAccent: () => {},
})

function applyAccent(hex: string) {
  const theme = ACCENTS.find((a) => a.hex.toLowerCase() === hex.toLowerCase()) ?? ACCENTS[0]
  const root = document.documentElement
  root.style.setProperty('--nx-accent', theme.hex)
  root.style.setProperty('--nx-accent-glow', theme.glow)
  root.style.setProperty('--nx-grid-glow', theme.grid)
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = useState(DEFAULT_ACCENT)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(ACCENT_STORAGE_KEY)
      if (stored) {
        setAccentState(stored)
        applyAccent(stored)
      }
    } catch {
      // localStorage can be blocked in private mode; default accent stays.
    }
  }, [])

  const setAccent = (hex: string) => {
    setAccentState(hex)
    applyAccent(hex)
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, hex)
    } catch {
      // ignore: theme still applies for this session
    }
  }

  return <ThemeContext.Provider value={{ accent, setAccent }}>{children}</ThemeContext.Provider>
}

export function useAccent() {
  return useContext(ThemeContext)
}
