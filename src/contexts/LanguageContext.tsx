import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react"

import { pt } from "../i18n/pt"
import { en } from "../i18n/en"
import { es } from "../i18n/es"

const languages = { pt, en, es }

export type Lang = keyof typeof languages

type LanguageContextType = {
  language: Lang
  setLanguage: Dispatch<SetStateAction<Lang>>
  t: typeof pt
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
)

export function LanguageProvider({
  children,
}: {
  children: ReactNode
}) {
  const [language, setLanguage] = useState<Lang>(() => {
    const savedLanguage = localStorage.getItem("language")

    if (
      savedLanguage === "pt" ||
      savedLanguage === "en" ||
      savedLanguage === "es"
    ) {
      return savedLanguage
    }

    return "pt"
  })

  useEffect(() => {
    localStorage.setItem("language", language)

    document.documentElement.lang =
      language === "pt"
        ? "pt-BR"
        : language === "en"
          ? "en"
          : "es"
  }, [language])

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: languages[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error(
      "useLanguage must be used within LanguageProvider",
    )
  }

  return context
}