import {
  FileDown,
  Github,
  Linkedin,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

import {
  useLanguage,
} from "../../contexts/LanguageContext"

type SocialActionsProps = {
  showLabel?: boolean
  compact?: boolean
  showCv?: boolean
  className?: string
}

export default function SocialActions({
  showLabel = true,
  compact = false,
  showCv = true,
  className = "",
}: SocialActionsProps) {
  const { t, language } = useLanguage()

  const cvByLanguage: Record<string, string> = {
    pt: "/cv/LaisaAlb-PT.pdf",
    en: "/cv/LaisaAlb-EN.pdf",
    es: "/cv/LaisaAlb-ES.pdf",
  }

  const cvLink =
    cvByLanguage[language] ??
    cvByLanguage.pt

  const buttonSize = compact
    ? `
      h-9
      px-3
    `
    : `
      min-h-[44px]
      px-4
      sm:px-5
    `

  const iconOnlySize =
    !showLabel
      ? `
        w-10
        px-0
      `
      : ""

  return (
    <div
      className={`
        flex
        flex-wrap
        items-center

        gap-2.5

        ${className}
      `}
    >
      {/* =====================================================
          CURRÍCULO
      ===================================================== */}

      {showCv && (
        <motion.a
          href={cvLink}
          download
          whileHover={{
            y: -2,
          }}
          whileTap={{
            scale: 0.97,
          }}
          aria-label={
            showLabel
              ? undefined
              : t.about.cv
          }
          className={`
            group

            inline-flex
            items-center
            justify-center

            gap-2

            rounded-xl

            bg-[rgb(var(--primary))]

            ${buttonSize}
            ${iconOnlySize}

            text-[12px]
            font-semibold

            text-white

            shadow-[0_8px_24px_rgb(var(--primary)/0.14)]

            transition-all
            duration-300

            hover:bg-[rgb(var(--primary-hover))]
            hover:shadow-[0_12px_30px_rgb(var(--primary)/0.2)]

            focus:outline-none
            focus:ring-4
            focus:ring-[rgb(var(--secondary)/0.12)]

            dark:bg-[rgb(var(--secondary))]
            dark:hover:bg-[rgb(var(--secondary)/0.9)]
          `}
        >
          <FileDown
            size={16}
            strokeWidth={1.8}
            className="
              shrink-0

              transition-transform
              duration-300

              group-hover:translate-y-0.5
            "
          />

          {showLabel && (
            <span>
              {t.about.cv}
            </span>
          )}
        </motion.a>
      )}

      {/* =====================================================
          LINKEDIN
      ===================================================== */}

      <motion.a
        href="https://www.linkedin.com/in/laisaalbdev"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{
          y: -2,
        }}
        whileTap={{
          scale: 0.97,
        }}
        aria-label="LinkedIn"
        className={`
          group

          inline-flex
          items-center
          justify-center

          gap-2

          rounded-xl

          border
          border-[rgb(var(--color-border))]

          bg-[rgb(var(--surface)/0.55)]

          ${buttonSize}
          ${iconOnlySize}

          text-[12px]
          font-semibold

          text-[rgb(var(--color-text-muted))]

          backdrop-blur-xl

          transition-all
          duration-300

          hover:border-[rgb(var(--secondary)/0.28)]
          hover:bg-[rgb(var(--secondary)/0.07)]
          hover:text-[rgb(var(--secondary))]

          focus:outline-none
          focus:ring-4
          focus:ring-[rgb(var(--secondary)/0.1)]

          dark:border-white/10
        `}
      >
        <Linkedin
          size={16}
          strokeWidth={1.8}
          className="
            shrink-0

            transition-transform
            duration-300

            group-hover:scale-105
          "
        />

        {showLabel && (
          <span>
            LinkedIn
          </span>
        )}
      </motion.a>

      {/* =====================================================
          GITHUB
      ===================================================== */}

      <motion.a
        href="https://github.com/LaisaAlb"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{
          y: -2,
        }}
        whileTap={{
          scale: 0.97,
        }}
        aria-label="GitHub"
        className={`
          group

          inline-flex
          items-center
          justify-center

          gap-2

          rounded-xl

          border
          border-[rgb(var(--color-border))]

          bg-[rgb(var(--surface)/0.55)]

          ${buttonSize}
          ${iconOnlySize}

          text-[12px]
          font-semibold

          text-[rgb(var(--color-text-muted))]

          backdrop-blur-xl

          transition-all
          duration-300

          hover:border-[rgb(var(--accent)/0.28)]
          hover:bg-[rgb(var(--accent)/0.07)]
          hover:text-[rgb(var(--accent))]

          focus:outline-none
          focus:ring-4
          focus:ring-[rgb(var(--accent)/0.1)]

          dark:border-white/10
        `}
      >
        <Github
          size={16}
          strokeWidth={1.8}
          className="
            shrink-0

            transition-transform
            duration-300

            group-hover:rotate-[4deg]
            group-hover:scale-105
          "
        />

        {showLabel && (
          <span>
            GitHub
          </span>
        )}
      </motion.a>
    </div>
  )
}