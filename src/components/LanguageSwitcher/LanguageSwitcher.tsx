import { useState } from "react"
import { useLanguage } from "../../contexts/LanguageContext"

import brFlag from "../../assets/images/flags/brasil.png"
import usFlag from "../../assets/images/flags/usa.png"
import esFlag from "../../assets/images/flags/spain.png"

const languages = [
  { code: "pt", label: "PT", flag: brFlag },
  { code: "en", label: "EN", flag: usFlag },
  { code: "es", label: "ES", flag: esFlag },
] as const

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  const [open, setOpen] = useState(false)

  const selected =
    languages.find((lang) => lang.code === language) ?? languages[0]

  function handleSelect(lang: (typeof languages)[number]) {
    setLanguage(lang.code)
    setOpen(false)
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="
          flex items-center gap-2 rounded-md border border-zinc-200/60
          px-3 py-2 text-text transition hover:text-[rgb(var(--purple))]
          dark:border-zinc-800
        "
        style={{
          backgroundColor: "rgb(var(--color-bg-secondary) / 0.6)",
        }}
      >
        <span className="text-sm font-semibold">{selected.label}</span>

        <img
          src={selected.flag}
          alt=""
          className="h-5 w-7 object-cover"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="
            absolute bottom-full z-50 mb-2 w-full overflow-hidden
            rounded-md border border-zinc-200/60 shadow-lg
            dark:border-zinc-800 md:bottom-auto md:top-full
            md:mb-0 md:mt-2
          "
          style={{
            backgroundColor: "rgb(var(--color-bg-secondary))",
          }}
        >
          {languages.map((lang) => {
            const active = language === lang.code

            return (
              <li
                key={lang.code}
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(lang)}
                className="
                  group relative flex cursor-pointer select-none
                  items-center gap-2 px-3 py-2 text-text
                "
              >
                <div
                  className="
                    pointer-events-none absolute inset-0 opacity-0
                    transition-opacity group-hover:opacity-100
                  "
                  style={{
                    backgroundColor: "rgb(var(--purple-soft))",
                  }}
                />

                <span className="relative flex items-center gap-2">
                  <img
                    src={lang.flag}
                    alt=""
                    className="h-5 w-5 rounded-full object-cover"
                  />

                  <span className="text-sm font-semibold">
                    {lang.label}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}