import { useState } from "react"
import { BriefcaseBusiness, Check, ChevronDown, Code2, MapPin, Sparkles } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useLanguage } from "../../contexts/LanguageContext"
import { experiences } from "../../service/getDataExperiences"

export default function ExperienceSection() {
  const { t } = useLanguage()
  const [openId, setOpenId] = useState<number | null>(experiences[0]?.id ?? null)

  if (!t?.experience) return null

  function toggle(id: number) {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[rgb(var(--color-bg))] px-5 py-20 text-[rgb(var(--color-text))] sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 25, 0], y: [0, -15, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[-12%] top-[18%] h-[380px] w-[380px] rounded-full bg-[rgb(var(--secondary)/0.04)] blur-[130px]"
        />

        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 18, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-12%] right-[-8%] h-[340px] w-[340px] rounded-full bg-[rgb(var(--accent)/0.045)] blur-[125px]"
        />

        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-[24%] hidden h-[520px] w-[520px] -translate-x-1/2 rounded-full border border-[rgb(var(--secondary)/0.055)] lg:block"
        />

        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,rgb(var(--color-border)/0.4)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--color-border)/0.4)_1px,transparent_1px)] [background-size:90px_90px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)] dark:opacity-[0.035]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1180px]">
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.15rem,3.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.05em]"
          >
            {t.experience.header.start}{" "}
            <span className="text-[rgb(var(--secondary))]">
              {t.experience.header.engineering}
            </span>
            ,{" "}
            <span className="text-[rgb(var(--primary))]">
              {t.experience.header.product}
            </span>{" "}
            {t.experience.header.connector}{" "}
            <span className="text-[rgb(var(--accent))]">
              {t.experience.header.leadership}
            </span>
            .
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-[650px] text-[14px] leading-7 text-[rgb(var(--color-text-muted))] sm:text-[15px]"
          >
            {t.experience.header.description}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[rgb(var(--secondary))] to-transparent"
          />
        </div>

        <div className="relative mt-14 lg:mt-16">
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-8 left-[22px] top-8 w-px origin-top bg-gradient-to-b from-[rgb(var(--secondary)/0.45)] via-[rgb(var(--color-border))] to-[rgb(var(--accent)/0.3)] sm:left-[27px]"
          />

          <div className="space-y-4">
            {experiences.map((exp, index) => {
              const data = t.experience.items[exp.id]
              if (!data) return null

              const isOpen = openId === exp.id

              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: Math.min(index * 0.07, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative pl-[56px] sm:pl-[70px]"
                >
                  <motion.div
                    animate={{
                      scale: isOpen ? 1.06 : 1,
                      rotate: isOpen ? [0, -3, 3, 0] : 0,
                    }}
                    transition={{ duration: 0.5 }}
                    className={`absolute left-0 top-[26px] z-20 flex h-[45px] w-[45px] items-center justify-center rounded-2xl border bg-[rgb(var(--surface))] shadow-[0_8px_25px_rgb(var(--primary)/0.05)] transition-colors sm:h-[55px] sm:w-[55px] dark:border-white/10 ${
                      isOpen
                        ? "border-[rgb(var(--secondary)/0.3)]"
                        : "border-[rgb(var(--color-border))]"
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl bg-[rgb(var(--color-bg-secondary))] sm:h-10 sm:w-10">
                      <img
                        src={exp.logo}
                        alt={data.company}
                        className="h-[75%] w-[75%] object-contain"
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    animate={{ y: isOpen ? -2 : 0 }}
                    className={`overflow-hidden rounded-[22px] border transition-all duration-500 dark:border-white/10 ${
                      isOpen
                        ? "border-[rgb(var(--secondary)/0.2)] bg-[rgb(var(--surface))] shadow-[0_20px_60px_rgb(var(--primary)/0.07)]"
                        : "border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.55)] hover:border-[rgb(var(--secondary)/0.18)] hover:bg-[rgb(var(--surface)/0.8)]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(exp.id)}
                      aria-expanded={isOpen}
                      className="group flex w-full cursor-pointer items-center justify-between gap-5 p-5 text-left sm:p-6 lg:px-8"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--accent))]">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="h-1 w-1 rounded-full bg-[rgb(var(--color-border))]" />

                          <span className="truncate text-[10px] font-medium uppercase tracking-[0.12em] text-[rgb(var(--color-text-muted))]">
                            {data.company}
                          </span>
                        </div>

                        <h3 className="mt-2 text-[18px] font-semibold leading-tight tracking-[-0.025em] text-[rgb(var(--color-text))] transition-colors duration-300 group-hover:text-[rgb(var(--secondary))] sm:text-[21px] lg:text-[23px]">
                          {data.role}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[rgb(var(--color-text-muted))]">
                          {data.period && <span>{data.period}</span>}

                          {data.type && (
                            <>
                              <span className="h-1 w-1 rounded-full bg-[rgb(var(--accent))]" />
                              <span>{data.type}</span>
                            </>
                          )}

                          {data.location && (
                            <>
                              <span className="hidden h-1 w-1 rounded-full bg-[rgb(var(--color-border))] sm:block" />

                              <span className="hidden items-center gap-1 sm:flex">
                                <MapPin size={11} />
                                {data.location}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 dark:border-white/10 ${
                          isOpen
                            ? "border-[rgb(var(--secondary)/0.15)] bg-[rgb(var(--secondary)/0.08)] text-[rgb(var(--secondary))]"
                            : "border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))]"
                        }`}
                      >
                        <ChevronDown size={17} strokeWidth={1.8} />
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: {
                              duration: 0.45,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: {
                              duration: 0.25,
                              delay: 0.08,
                            },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[rgb(var(--color-border))] px-5 pb-7 pt-6 dark:border-white/10 sm:px-6 lg:px-8 lg:pb-8">
                            {data.about && (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                              >
                                <div className="flex items-center gap-2">
                                  <BriefcaseBusiness
                                    size={14}
                                    strokeWidth={1.8}
                                    className="text-[rgb(var(--secondary))]"
                                  />

                                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[rgb(var(--secondary))]">
                                    {t.experience.labels.about}
                                  </p>
                                </div>

                                <p className="mt-3 w-full text-[13px] leading-6 text-[rgb(var(--color-text-muted))] sm:text-[14px] sm:leading-7 lg:text-[15px]">
                                  {data.about}
                                </p>
                              </motion.div>
                            )}

                            {data.activities?.length ? (
                              <div className="mt-8">
                                <div className="flex items-center gap-2">
                                  <Code2
                                    size={14}
                                    strokeWidth={1.8}
                                    className="text-[rgb(var(--secondary))]"
                                  />

                                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[rgb(var(--secondary))]">
                                    {t.experience.labels.activities}
                                  </p>
                                </div>

                                <div className="mt-4 grid gap-3 lg:grid-cols-2">
                                  {data.activities.map((item, itemIndex) => (
                                    <motion.div
                                      key={`${item}-${itemIndex}`}
                                      initial={{ opacity: 0, y: 10 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ delay: 0.12 + itemIndex * 0.04 }}
                                      whileHover={{ y: -2 }}
                                      className="flex items-start gap-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-secondary)/0.45)] p-4 text-[13px] leading-6 text-[rgb(var(--color-text-muted))] transition-colors hover:border-[rgb(var(--secondary)/0.18)] dark:border-white/10 sm:text-[14px]"
                                    >
                                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[rgb(var(--accent))]" />
                                      <span>{item}</span>
                                    </motion.div>
                                  ))}
                                </div>
                              </div>
                            ) : null}

                            {data.results?.length ? (
                              <div className="mt-8">
                                <div className="flex items-center gap-2">
                                  <Sparkles
                                    size={14}
                                    strokeWidth={1.8}
                                    className="text-[rgb(var(--accent))]"
                                  />

                                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[rgb(var(--accent))]">
                                    {t.experience.labels.results}
                                  </p>
                                </div>

                                <div className="mt-4 grid gap-3 lg:grid-cols-2">
                                  {data.results.map((result, resultIndex) => (
                                    <motion.div
                                      key={`${result}-${resultIndex}`}
                                      initial={{ opacity: 0, y: 10 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ delay: 0.16 + resultIndex * 0.04 }}
                                      whileHover={{ y: -2 }}
                                      className="flex items-start gap-3 rounded-xl border border-[rgb(var(--accent)/0.1)] bg-[rgb(var(--accent)/0.035)] p-4 text-[13px] leading-6 text-[rgb(var(--color-text-muted))] sm:text-[14px]"
                                    >
                                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]">
                                        <Check size={11} strokeWidth={2.2} />
                                      </span>

                                      <span>{result}</span>
                                    </motion.div>
                                  ))}
                                </div>
                              </div>
                            ) : null}

                            {(data.technologies?.length || data.skills?.length) && (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.22 }}
                                className="mt-8 border-t border-[rgb(var(--color-border))] pt-6 dark:border-white/10"
                              >
                                <div className="flex flex-wrap gap-2">
                                  {data.technologies?.map((tech) => (
                                    <span
                                      key={tech}
                                      className="rounded-lg border border-[rgb(var(--secondary)/0.1)] bg-[rgb(var(--secondary)/0.07)] px-3 py-2 text-[10px] font-medium text-[rgb(var(--secondary))]"
                                    >
                                      {tech}
                                    </span>
                                  ))}

                                  {data.skills?.map((skill) => (
                                    <span
                                      key={skill}
                                      className="rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-secondary)/0.6)] px-3 py-2 text-[10px] font-medium text-[rgb(var(--color-text-muted))] dark:border-white/10"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}