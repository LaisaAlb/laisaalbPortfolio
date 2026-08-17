import { useCallback, useMemo, useRef, useState } from "react"
import { motion, type MotionProps } from "framer-motion"
import { projects as allProjects } from "../../service/getDataProjects"
import { ProjectCard } from "../../components/ProjectCard/ProjectCard"
import { useLanguage } from "../../contexts/LanguageContext"

const CONFIG = {
  DESKTOP: {
    ACTIVE_FLEX: 2.8,
    INACTIVE_FLEX: 1.5,
    HEIGHT: "h-[450px]",
    GAP: "gap-3",
  },
  MOBILE: {
    CARD_HEIGHT: "h-[420px] sm:h-[440px]",
    CARD_WIDTH: "w-[82vw] max-w-[310px] sm:w-[330px] sm:max-w-[330px]",
  },
  ANIMATION: {
    SPRING: {
      type: "spring" as const,
      stiffness: 100,
      damping: 23,
      mass: 1,
    },
    GLOW_BLUE: {
      duration: 18,
      x: [0, 30, 0],
      y: [0, -20, 0],
      scale: [1, 1.04, 1],
    },
    GLOW_CORAL: {
      duration: 21,
      x: [0, -25, 0],
      y: [0, 18, 0],
      scale: [1, 0.97, 1],
    },
  },
} as const

const fadeInUp = (duration = 0.65, delay = 0): MotionProps => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration, delay, ease: "easeOut" },
})

const slideIn = (duration = 0.55, delay = 0): MotionProps => ({
  initial: { opacity: 0, x: 20 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration, delay, ease: "easeOut" },
})

function useProjects() {
  const { t } = useLanguage()

  const translatedProjects = useMemo(() => {
    return allProjects.map((project, index) => ({
      ...project,
      ...(t.projects[index] ?? {}),
    }))
  }, [t])

  return translatedProjects
}

function useDebouncedHover(delay = 100) {
  const [activeIndex, setActiveIndex] = useState(0)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleHover = useCallback((index: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setActiveIndex(index)
  }, [])

  const handleLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      setActiveIndex(0)
    }, delay)
  }, [delay])

  return {
    activeIndex,
    handleHover,
    handleLeave,
  }
}

function ProjectsBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <motion.div
        animate={CONFIG.ANIMATION.GLOW_BLUE}
        transition={{
          duration: CONFIG.ANIMATION.GLOW_BLUE.duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-8%] top-[8%] h-[360px] w-[360px] rounded-full bg-[rgb(var(--secondary)/0.045)] blur-[130px]"
      />

      <motion.div
        animate={CONFIG.ANIMATION.GLOW_CORAL}
        transition={{
          duration: CONFIG.ANIMATION.GLOW_CORAL.duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-12%] right-[-6%] h-[330px] w-[330px] rounded-full bg-[rgb(var(--accent)/0.05)] blur-[120px]"
      />

      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,rgb(var(--color-border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--color-border)/0.35)_1px,transparent_1px)] [background-size:90px_90px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_72%)] dark:opacity-[0.035]" />
    </div>
  )
}

interface ProjectHintProps {
  text: string
  mobile?: boolean
}

function ProjectHint({ text, mobile = false }: ProjectHintProps) {
  return (
    <motion.div
      {...fadeInUp(0.5, 0.18)}
      className={`flex items-center justify-center gap-2 ${
        mobile ? "lg:hidden" : "hidden lg:flex"
      }`}
    >
      <motion.span
        animate={{ x: [0, 4, 0] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="text-[rgb(var(--secondary))]"
      >
        ↔
      </motion.span>

      <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[rgb(var(--color-text-muted))]">
        {text}
      </span>
    </motion.div>
  )
}

export default function ProjectsSection() {
  const { t } = useLanguage()
  const translatedProjects = useProjects()
  const { activeIndex, handleHover, handleLeave } = useDebouncedHover()

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[rgb(var(--color-bg-secondary))] px-5 py-20 text-[rgb(var(--color-text))] sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16"
    >
      <ProjectsBackground />

      <div className="relative z-10 mx-auto max-w-[1380px]">
        <div className="mx-auto flex max-w-[850px] flex-col items-center text-center">
          <motion.h2
            {...fadeInUp(0.65, 0.07)}
            className="max-w-[760px] text-[clamp(2.15rem,3.4vw,3.65rem)] font-semibold leading-[1] tracking-[-0.05em]"
          >
            {t.projectsSection.titleStart}{" "}
            <span className="text-[rgb(var(--secondary))]">
              {t.projectsSection.product}
            </span>{" "}
            {t.projectsSection.connector}{" "}
            <span className="text-[rgb(var(--accent))]">
              {t.projectsSection.experience}
            </span>
            .
          </motion.h2>

          <motion.p
            {...fadeInUp(0.6, 0.12)}
            className="mt-5 max-w-[610px] text-[14px] leading-7 text-[rgb(var(--color-text-muted))] sm:text-[15px]"
          >
            {t.projectsSection.description}
          </motion.p>

          <div className="mt-7">
            <ProjectHint text={t.projectsSection.desktopHint} />
            <ProjectHint text={t.projectsSection.mobileHint} mobile />
          </div>
        </div>

        <div
          className={`mt-8 hidden ${CONFIG.DESKTOP.HEIGHT} ${CONFIG.DESKTOP.GAP} lg:flex`}
          onMouseLeave={handleLeave}
        >
          {translatedProjects.map((project, index) => {
            const isActive = activeIndex === index

            return (
              <motion.div
                key={project.id}
                onMouseEnter={() => handleHover(index)}
                animate={{
                  flex: isActive
                    ? CONFIG.DESKTOP.ACTIVE_FLEX
                    : CONFIG.DESKTOP.INACTIVE_FLEX,
                }}
                transition={CONFIG.ANIMATION.SPRING}
                className="relative min-w-0 overflow-hidden rounded-[24px] border border-[rgb(var(--color-border))] bg-[rgb(var(--surface))] shadow-[0_14px_42px_rgb(var(--primary)/0.035)] transition-colors duration-300 hover:border-[rgb(var(--secondary)/0.2)] dark:border-white/10"
              >
                <ProjectCard
                  project={project}
                  index={index}
                  compact={!isActive}
                  expanded={isActive}
                />
              </motion.div>
            )
          })}
        </div>

        <div className="mt-8 lg:hidden">
          <div className="-mx-5 overflow-x-auto px-5 pb-5 scroll-smooth snap-x snap-mandatory overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8">
            <div className="flex w-max gap-4">
              {translatedProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  {...slideIn(0.55, Math.min(index * 0.05, 0.2))}
                  className={`${CONFIG.MOBILE.CARD_HEIGHT} ${CONFIG.MOBILE.CARD_WIDTH} shrink-0 snap-start`}
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    compact={false}
                    expanded
                  />
                </motion.div>
              ))}

              <div aria-hidden="true" className="w-1 shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}