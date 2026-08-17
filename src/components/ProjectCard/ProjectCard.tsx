import { useEffect, useState } from "react"
import { ArrowUpRight, Check, Github, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

type Project = {
  id: string | number
  title: string
  summary: string
  description: string
  image: string
  github?: string
  video?: string
  techs: string[]
  features?: string[]
  role?: string
  year?: string
  category?: string
  emoji: React.ElementType
}

interface ProjectCardProps {
  project: Project
  index?: number
  compact?: boolean
  expanded?: boolean
}

export function ProjectCard({
  project,
  index = 0,
  compact = false,
  expanded = true,
}: ProjectCardProps) {
  const [open, setOpen] = useState(false)
  const Icon = project.emoji

  useEffect(() => {
    if (!open) return

    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }

    window.addEventListener("keydown", handleEscape)

    return () => {
      window.removeEventListener("keydown", handleEscape)
    }
  }, [open])

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.65,
          delay: Math.min(index * 0.06, 0.24),
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group relative h-full w-full overflow-hidden rounded-[24px] bg-[rgb(var(--surface))] text-left dark:bg-[rgb(var(--surface))]"
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Abrir projeto ${project.title}`}
          className="relative block h-full w-full overflow-hidden text-left"
        >
          <motion.img
            src={project.image}
            alt={project.title}
            loading="lazy"
            animate={{ scale: expanded ? 1.02 : 1.08 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#08111F]/95 via-[#08111F]/30 to-[#08111F]/5" />

          <motion.div
            animate={{ opacity: expanded ? 0.22 : 0.48 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-[#0B1220]"
          />

          <motion.div
            animate={{
              opacity: expanded ? 1 : 0,
              scale: expanded ? 1 : 0.75,
            }}
            transition={{ duration: 0.45 }}
            className="pointer-events-none absolute bottom-[-90px] right-[-80px] h-[260px] w-[260px] rounded-full bg-[rgb(var(--secondary)/0.18)] blur-[80px]"
          />

          <div className="absolute left-0 right-0 top-0 z-20 flex items-start justify-between p-4 sm:p-5">
            <div className="flex h-9 min-w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 px-2 text-[10px] font-semibold tracking-[0.13em] text-white shadow-sm backdrop-blur-xl">
              {String(index + 1).padStart(2, "0")}
            </div>

            <AnimatePresence>
              {expanded && project.category && (
                <motion.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-full border border-white/15 bg-[#0B1220]/35 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-white backdrop-blur-xl"
                >
                  {project.category}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {compact && !expanded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center px-3 pb-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white backdrop-blur-xl">
                  <Icon size={18} strokeWidth={1.7} />
                </div>

                <div className="mt-5 flex max-h-[170px] items-center justify-center">
                  <h3 className="rotate-180 text-[15px] font-semibold tracking-[0.02em] text-white [writing-mode:vertical-rl]">
                    {project.title}
                  </h3>
                </div>

                <span className="mt-5 h-6 w-[2px] rounded-full bg-[rgb(var(--accent))]" />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{
                  duration: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6 lg:p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white backdrop-blur-xl">
                    <Icon size={18} strokeWidth={1.7} />
                  </div>

                  {(project.role || project.year) && (
                    <div className="flex flex-wrap items-center gap-2 text-[9px] font-medium uppercase tracking-[0.12em] text-white/65">
                      {project.role && <span>{project.role}</span>}

                      {project.role && project.year && (
                        <span className="h-1 w-1 rounded-full bg-[rgb(var(--accent))]" />
                      )}

                      {project.year && <span>{project.year}</span>}
                    </div>
                  )}
                </div>

                <h3 className="mt-5 max-w-[420px] text-[26px] font-semibold leading-[1.05] tracking-[-0.04em] text-white lg:text-[30px]">
                  {project.title}
                </h3>

                <p className="mt-3 max-w-[470px] text-[12px] leading-5 text-white/70 sm:text-[13px] sm:leading-6">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.techs.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/15 bg-white/[0.08] px-2.5 py-1.5 text-[9px] font-medium text-white/80 backdrop-blur-md"
                    >
                      {tech}
                    </span>
                  ))}

                  {project.techs.length > 3 && (
                    <span className="rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1.5 text-[9px] font-semibold text-[rgb(var(--accent))]">
                      +{project.techs.length - 3}
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white">
                    Ver projeto
                  </span>

                  <motion.span
                    whileHover={{ rotate: 5, scale: 1.08 }}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#142033] shadow-lg"
                  >
                    <ArrowUpRight size={15} strokeWidth={1.9} />
                  </motion.span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 z-30 rounded-[24px] border border-white/10 transition-colors duration-300 group-hover:border-white/25" />
        </button>
      </motion.article>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onMouseDown={() => setOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1220]/70 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseDown={(event) => event.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-[1080px] overflow-y-auto rounded-[26px] border border-[rgb(var(--color-border))] bg-[rgb(var(--surface))] shadow-[0_40px_120px_rgba(0,0,0,0.28)] dark:border-white/10"
            >
              <div className="sticky top-0 z-30 flex justify-end p-4">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Fechar projeto"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.85)] text-[rgb(var(--color-text))] shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-[rgb(var(--accent)/0.35)] hover:text-[rgb(var(--accent))] dark:border-white/10"
                >
                  <X size={18} strokeWidth={1.8} />
                </button>
              </div>

              <div className="px-5 pb-8 sm:px-8 sm:pb-10 lg:px-10 lg:pb-12">
                <div className="relative aspect-[16/7] overflow-hidden rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-secondary))] dark:border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/20 to-transparent" />
                </div>

                <div className="mt-8 grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgb(var(--secondary)/0.1)] text-[rgb(var(--secondary))]">
                      <Icon size={19} strokeWidth={1.7} />
                    </div>

                    <h2 className="mt-5 text-[30px] font-semibold leading-tight tracking-[-0.045em] text-[rgb(var(--color-text))] sm:text-[36px]">
                      {project.title}
                    </h2>

                    {(project.role || project.year || project.category) && (
                      <div className="mt-4 flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.1em] text-[rgb(var(--color-text-muted))]">
                        {project.role && <span>{project.role}</span>}

                        {project.category && (
                          <>
                            {project.role && (
                              <span className="h-1 w-1 rounded-full bg-[rgb(var(--accent))]" />
                            )}
                            <span>{project.category}</span>
                          </>
                        )}

                        {project.year && (
                          <>
                            {(project.role || project.category) && (
                              <span className="h-1 w-1 rounded-full bg-[rgb(var(--accent))]" />
                            )}
                            <span>{project.year}</span>
                          </>
                        )}
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.techs.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg bg-[rgb(var(--secondary)/0.08)] px-3 py-2 text-[10px] font-medium text-[rgb(var(--secondary))]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[15px] leading-7 text-[rgb(var(--color-text-muted))] sm:text-[16px] sm:leading-8">
                      {project.description}
                    </p>

                    {project.features?.length ? (
                      <div className="mt-8">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--accent))]">
                          O que eu fiz
                        </p>

                        <ul className="mt-5 space-y-4">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-3 text-sm leading-6 text-[rgb(var(--color-text-muted))]"
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[rgb(var(--secondary)/0.1)] text-[rgb(var(--secondary))]">
                                <Check size={12} strokeWidth={2.2} />
                              </span>

                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div className="mt-9 flex flex-wrap gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex min-h-[46px] items-center justify-center gap-3 rounded-xl bg-[rgb(var(--primary))] px-5 text-sm font-semibold text-white shadow-[0_10px_28px_rgb(var(--primary)/0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[rgb(var(--primary-hover))] dark:bg-[rgb(var(--secondary))]"
                        >
                          <Github size={17} strokeWidth={1.8} />
                          Ver código
                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>
                      )}

                      {project.video && (
                        <a
                          href={project.video}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex min-h-[46px] items-center justify-center gap-3 rounded-xl border border-[rgb(var(--color-border))] px-5 text-sm font-semibold text-[rgb(var(--color-text))] transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgb(var(--secondary)/0.35)] hover:text-[rgb(var(--secondary))] dark:border-white/10"
                        >
                          Ver projeto
                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}