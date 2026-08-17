import { useEffect, useState, type MouseEvent } from "react"
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react"
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher"
import ThemeToggle from "../ThemeToggle/ThemeToggle"
import logoLaranja from "../../assets/images/logoLaranja.png"
import logoBranca from "../../assets/images/logoBranca.png"
import { useLanguage } from "../../contexts/LanguageContext"
import { useTheme } from "../../contexts/ThemeContext"

export default function Navbar() {
  const { t, language } = useLanguage()
  const { isDark } = useTheme()

  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  const navItems = [
    { label: t.nav.projects, href: "#projects" },
    {label: t.nav.services, href: "#services"},
    { label: t.nav.about, href: "#about" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.education, href: "#education" },
    { label: t.nav.contact, href: "#contact" },
  ]

  const cvLinks = {
    pt: "/cv/LaisaAlb-PT.pdf",
    en: "/cv/LaisaAlb-EN.pdf",
    es: "/cv/LaisaAlb-ES.pdf",
  } as const

  const cvLink = cvLinks[language] ?? cvLinks.pt

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    const sectionIds = [
      "hero",
      "projects",
      "about",
      "experience",
      "skills",
      "education",
      "contact",
    ]

    function updateActiveSection() {
      const navbarOffset = 120
      const scrollPosition = window.scrollY + navbarOffset

      let currentSection = "hero"

      sectionIds.forEach((id) => {
        const section = document.getElementById(id)

        if (!section) return

        if (scrollPosition >= section.offsetTop) {
          currentSection = id
        }
      })

      setActiveSection(currentSection)
    }

    updateActiveSection()

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    })

    window.addEventListener("resize", updateActiveSection)

    return () => {
      window.removeEventListener("scroll", updateActiveSection)
      window.removeEventListener("resize", updateActiveSection)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  function handleNavigation(
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    event.preventDefault()

    const id = href.replace("#", "")
    const element = document.getElementById(id)

    if (!element) return

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })

    setActiveSection(id)
    setOpen(false)
  }

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <div
          className={`mx-auto flex max-w-[var(--container-max)] items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:px-6 lg:px-7 ${scrolled
              ? "h-[62px] border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.82)] shadow-[var(--shadow-md)] backdrop-blur-2xl"
              : "h-[68px] border border-transparent bg-transparent"
            }`}
        >
          <a
            href="#hero"
            onClick={(event) => handleNavigation(event, "#hero")}
            aria-label={t.nav.home}
            className="group flex shrink-0 items-center"
          >
            <img
              src={isDark ? logoBranca : logoLaranja}
              alt="Laísa Albuquerque"
              className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04] sm:h-11"
            />
          </a>

          <div className="hidden items-center gap-5 lg:flex">
            <nav
              aria-label={t.nav.mainNavigation}
              className="flex items-center gap-5"
            >
              {navItems.map((item) => {
                const id = item.href.replace("#", "")
                const active = activeSection === id

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(event) =>
                      handleNavigation(event, item.href)
                    }
                    aria-current={active ? "page" : undefined}
                    className={`nav-link relative py-2 text-[13px] font-medium after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:-translate-x-1/2 after:rounded-full after:bg-[rgb(var(--accent))] after:transition-all after:duration-300 ${active
                        ? "nav-link-active after:w-4"
                        : "after:w-0"
                      }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>

            <div className="flex items-center gap-1 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.6)] p-1 shadow-[var(--shadow-sm)] backdrop-blur-xl">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>

            <a
              href={cvLink}
              download
              className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[rgb(var(--primary))] px-5 text-[12px] font-semibold text-white shadow-[0_8px_24px_rgb(var(--primary)/0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-[0_12px_30px_rgb(var(--primary)/0.2)] dark:bg-[rgb(var(--secondary))] dark:hover:bg-blue-900"
            >
              {t.nav.curriculum}

              <ArrowUpRight
                size={14}
                strokeWidth={1.9}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t.nav.openMenu}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.72)] text-[rgb(var(--color-text))] shadow-[var(--shadow-sm)] backdrop-blur-xl transition-all duration-300 hover:border-[rgb(var(--secondary)/0.35)] hover:bg-[rgb(var(--secondary-soft))] hover:text-[rgb(var(--secondary))] lg:hidden"
          >
            <Menu size={19} strokeWidth={1.8} />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-300 lg:hidden ${open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
          }`}
      >
        <button
          type="button"
          aria-label={t.nav.closeMenu}
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/30 backdrop-blur-[3px] dark:bg-black/60"
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.openMenu}
          className={`absolute right-0 top-0 flex h-[100dvh] w-[88%] max-w-[340px] flex-col border-l border-[rgb(var(--color-border))] bg-[rgb(var(--surface))] text-[rgb(var(--color-text))] shadow-[-20px_0_70px_rgb(11_18_32/0.18)] transition-transform duration-300 dark:bg-[rgb(var(--surface))] ${open ? "translate-x-0" : "translate-x-full"
            }`}
        >
          <div className="flex shrink-0 items-center justify-between border-b border-[rgb(var(--color-border))] px-5 py-4">
            <a
              href="#hero"
              onClick={(event) =>
                handleNavigation(event, "#hero")
              }
              aria-label={t.nav.home}
              className="flex items-center"
            >
              <img
                src={isDark ? logoBranca : logoLaranja}
                alt="Laísa Albuquerque"
                className="h-8 w-auto object-contain"
              />
            </a>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.nav.closeMenu}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg))] text-[rgb(var(--color-text))] transition-colors hover:bg-[rgb(var(--secondary-soft))] hover:text-[rgb(var(--secondary))]"
            >
              <X size={18} strokeWidth={1.8} />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <nav
              aria-label={t.nav.mobileNavigation}
              className="flex flex-col px-5 py-3"
            >
              {navItems.map((item) => {
                const id = item.href.replace("#", "")
                const active = activeSection === id

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(event) =>
                      handleNavigation(event, item.href)
                    }
                    aria-current={active ? "page" : undefined}
                    className={`group flex min-h-[48px] items-center justify-between border-b border-[rgb(var(--color-border))] py-3 text-[15px] font-medium transition-colors duration-200 ${active
                        ? "text-[rgb(var(--accent))]"
                        : "text-[rgb(var(--color-text))] hover:text-[rgb(var(--secondary))]"
                      }`}
                  >
                    <span>{item.label}</span>

                    <ArrowRight
                      size={16}
                      strokeWidth={1.8}
                      className={`transition-all duration-200 ${active
                          ? "translate-x-0 text-[rgb(var(--accent))] opacity-100"
                          : "-translate-x-1 text-[rgb(var(--color-text-muted))] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                    />
                  </a>
                )
              })}

              <a
                href={cvLink}
                download
                className="group mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[rgb(var(--primary))] px-4 text-[12px] font-semibold text-white transition-all duration-300 hover:bg-blue-800 dark:bg-[rgb(var(--secondary))] dark:hover:bg-blue-900"
              >
                {t.nav.curriculum}

                <ArrowUpRight
                  size={14}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </nav>
          </div>

          <div className="shrink-0 border-t border-[rgb(var(--color-border))] bg-[rgb(var(--surface))] px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-medium text-[rgb(var(--color-text-muted))]">
                {t.nav.preferences}
              </span>

              <div className="flex items-center gap-1 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg))] p-1">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}