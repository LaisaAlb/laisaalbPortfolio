import { ArrowUp } from "lucide-react"
import logoLaranja from "../../assets/images/logoLaranja.png"
import logoBranca from "../../assets/images/logoBranca.png"
import SocialActions from "../SocialActions/SocialActions"
import ThemeToggle from "../ThemeToggle/ThemeToggle"
import { useTheme } from "../../contexts/ThemeContext"
import { useLanguage } from "../../contexts/LanguageContext"

export default function Footer() {
  const { isDark } = useTheme()
  const { t } = useLanguage()

  function scrollToTop() {
    document.getElementById("hero")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <footer className="relative overflow-hidden border-t border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg))] px-5 py-8 text-[rgb(var(--color-text))] transition-colors duration-300 dark:border-white/10 sm:px-8 sm:py-10 lg:px-12 xl:px-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-[-100px] left-[8%] h-[220px] w-[220px] rounded-full bg-[rgb(var(--secondary)/0.04)] blur-[90px]" />
        <div className="absolute right-[5%] top-[-100px] h-[220px] w-[220px] rounded-full bg-[rgb(var(--accent)/0.04)] blur-[90px]" />
        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,rgb(var(--color-border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--color-border)/0.35)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] dark:opacity-[0.025]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px]">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col items-start gap-3">
            <a
              href="#hero"
              onClick={(event) => {
                event.preventDefault()
                scrollToTop()
              }}
              aria-label={t.footer.backToHome}
              className="group inline-flex items-center"
            >
              <img
                src={isDark ? logoBranca : logoLaranja}
                alt="Laísa Albuquerque"
                className="h-10 w-auto object-contain transition-all duration-300 group-hover:scale-[1.04]"
              />
            </a>

            <p className="max-w-[420px] text-[11px] leading-5 text-[rgb(var(--color-text-muted))]">
              {t.footer.description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:items-end">
            <a
              href="mailto:laisa275@gmail.com"
              className="text-[12px] font-medium text-[rgb(var(--color-text-muted))] transition-colors duration-300 hover:text-[rgb(var(--secondary))]"
            >
              laisa275@gmail.com
            </a>

            <SocialActions showLabel={false} />
          </div>
        </div>

        <div className="my-7 h-px w-full bg-[rgb(var(--color-border))] transition-colors duration-300 dark:bg-white/10" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[9px] font-medium uppercase tracking-[0.13em] text-[rgb(var(--color-text-muted))]">
            © {new Date().getFullYear()} Laísa Albuquerque
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--accent))]" />

              <span className="text-[9px] font-medium uppercase tracking-[0.13em] text-[rgb(var(--color-text-muted))]">
                {t.footer.createdWith}
              </span>
            </div>

            <div className="hidden h-5 w-px bg-[rgb(var(--color-border))] dark:bg-white/10 sm:block" />

            <ThemeToggle />

            <button
              type="button"
              onClick={scrollToTop}
              aria-label={t.footer.backToTop}
              title={t.footer.backToTop}
              className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.55)] text-[rgb(var(--color-text-muted))] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgb(var(--secondary)/0.28)] hover:bg-[rgb(var(--secondary)/0.07)] hover:text-[rgb(var(--secondary))] focus:outline-none focus:ring-4 focus:ring-[rgb(var(--secondary)/0.1)] dark:border-white/10"
            >
              <ArrowUp
                size={16}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}