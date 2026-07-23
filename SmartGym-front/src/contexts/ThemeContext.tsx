import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"

type Theme = "light" | "dark"

interface ColorOverrides {
  [key: string]: string
}

interface ThemeContextType {
  theme: Theme
  isOverridden: boolean
  customColors: ColorOverrides
  toggleTheme: () => void
  resetTheme: () => void
  updateColor: (token: string, value: string) => void
  resetColors: () => void
}

const STORAGE_KEY = "smartgym_custom_colors"
const THEME_KEY = "smartgym_theme"

const ThemeContext = createContext<ThemeContextType | null>(null)

function applyCustomColors(colors: ColorOverrides) {
  const root = document.documentElement
  for (const [token, value] of Object.entries(colors)) {
    if (value) root.style.setProperty(token, value)
    else root.style.removeProperty(token)
  }
}

function getOSTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const initialTheme = (() => {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored !== "light" && stored !== "dark") return null
    if (stored === getOSTheme()) {
      localStorage.removeItem(THEME_KEY)
      return null
    }
    return stored as Theme
  })()

  const [theme, setThemeState] = useState<Theme>(() => {
    return initialTheme ?? getOSTheme()
  })

  const [isOverridden, setIsOverridden] = useState(!!initialTheme)

  const [customColors, setCustomColors] = useState<ColorOverrides>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")
    } catch {
      return {}
    }
  })

  useEffect(() => {
    if (isOverridden) {
      document.documentElement.setAttribute("data-theme", theme)
    } else {
      document.documentElement.removeAttribute("data-theme")
    }
  }, [theme, isOverridden])

  useEffect(() => {
    if (isOverridden) return
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const handler = (e: MediaQueryListEvent) => setThemeState(e.matches ? "dark" : "light")
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [isOverridden])

  useEffect(() => {
    applyCustomColors(customColors)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customColors))
  }, [customColors])

  const toggleTheme = useCallback(() => {
    const osTheme = getOSTheme()
    if (!isOverridden) {
      const next: Theme = osTheme === "light" ? "dark" : "light"
      localStorage.setItem(THEME_KEY, next)
      setIsOverridden(true)
      setThemeState(next)
    } else {
      const next: Theme = theme === "light" ? "dark" : "light"
      const forcingOpposite = theme !== osTheme
      if (forcingOpposite) {
        localStorage.setItem(THEME_KEY, next)
        setThemeState(next)
      } else {
        localStorage.removeItem(THEME_KEY)
        setIsOverridden(false)
        setThemeState(next)
      }
    }
  }, [isOverridden, theme])

  const resetTheme = useCallback(() => {
    localStorage.removeItem(THEME_KEY)
    setIsOverridden(false)
    setThemeState(getOSTheme())
  }, [])

  const updateColor = useCallback((token: string, value: string) => {
    setCustomColors((prev) => ({ ...prev, [token]: value }))
  }, [])

  const resetColors = useCallback(() => {
    setCustomColors({})
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, isOverridden, customColors, toggleTheme, resetTheme, updateColor, resetColors }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be inside ThemeProvider")
  return ctx
}
