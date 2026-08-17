import { Moon, Sun } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useTheme } from "../../contexts/ThemeContext"

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.92 }}
      aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
      title={isDark ? "Modo claro" : "Modo escuro"}
      className="
        group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl
        border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.55)]
        text-[rgb(var(--color-text-muted))] backdrop-blur-xl transition-all duration-300
        hover:border-[rgb(var(--secondary)/0.28)] hover:bg-[rgb(var(--secondary)/0.07)]
        hover:text-[rgb(var(--secondary))] focus:outline-none focus:ring-4
        focus:ring-[rgb(var(--secondary)/0.1)] dark:border-white/10">
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
            transition={{ duration: 0.22 }}
            className="absolute">
            <Sun size={18} strokeWidth={1.8} />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
            transition={{ duration: 0.22 }}
            className="absolute"
          >
            <Moon size={18} strokeWidth={1.8} />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}