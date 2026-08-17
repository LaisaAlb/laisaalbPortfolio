import { createContext, useContext, useEffect, useMemo, useState, type ReactNode, } from "react"

type Theme = "light" | "dark"

type ThemeContextValue = {
  theme: Theme
  isDark: boolean
  toggleTheme: () => void
  setTheme: (
    theme: Theme,
  ) => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)
const THEME_STORAGE_KEY = "theme"

function getInitialTheme(): Theme {
  if (typeof window === "undefined") {
    return "light"
  }
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme
  }
  return window.matchMedia("(prefers-color-scheme: dark)",).matches ? "dark" : "light"
}

function applyThemeToHtml(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle("dark", theme === "dark")
  root.dataset.theme = theme
  root.style.colorScheme = theme
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const isDark = theme === "dark"
  useEffect(() => {
    applyThemeToHtml(theme)
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  function toggleTheme() {
    setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")
  }

  const value = useMemo(() => ({ theme, isDark, toggleTheme, setTheme }), [theme, isDark],)

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}