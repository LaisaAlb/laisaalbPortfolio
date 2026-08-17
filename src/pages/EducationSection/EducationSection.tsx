import { useMemo, useState } from "react"
import { Award, BookOpen, Check, ChevronDown, GraduationCap, Sparkles } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useLanguage } from "../../contexts/LanguageContext"
import { getCertificates, getEducation } from "../../service/getDataEducation"

export default function EducationSection() {
  const { t } = useLanguage()
  const educationBase = getEducation()
  const certificatesBase = getCertificates()

  const [openEducation, setOpenEducation] = useState<number | null>(1)
  const [openCertificate, setOpenCertificate] = useState<number | null>(null)

  const education = useMemo(() => {
    const translatedById = new Map(
      (t.education.items ?? []).map((item) => [item.id, item]),
    )

    return educationBase.map((base) => ({
      ...base,
      ...(translatedById.get(base.id) ?? {}),
    }))
  }, [educationBase, t.education.items])

  const certificates = useMemo(() => {
    const translatedById = new Map(
      (t.education.certificates ?? []).map((item) => [item.id, item]),
    )

    return certificatesBase.map((base) => ({
      ...base,
      ...(translatedById.get(base.id) ?? {}),
    }))
  }, [certificatesBase, t.education.certificates])

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[rgb(var(--color-bg))] px-5 py-20 text-[rgb(var(--color-text))] sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [-7, -4, -7] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[4%] top-[15%] hidden h-[180px] w-[140px] rounded-[24px] border border-[rgb(var(--secondary)/0.12)] bg-[rgb(var(--secondary)/0.035)] shadow-[0_20px_60px_rgb(var(--secondary)/0.04)] lg:block"
        >
          <div className="mx-5 mt-7 h-2 w-12 rounded-full bg-[rgb(var(--secondary)/0.12)]" />
          <div className="mx-5 mt-4 h-px bg-[rgb(var(--color-border)/0.7)]" />
          <div className="mx-5 mt-3 h-px w-[65%] bg-[rgb(var(--color-border)/0.55)]" />
          <div className="mx-5 mt-3 h-px w-[80%] bg-[rgb(var(--color-border)/0.55)]" />
          <div className="mx-5 mt-3 h-px w-[52%] bg-[rgb(var(--color-border)/0.55)]" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 12, 0], rotate: [8, 5, 8] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[5%] top-[12%] hidden h-[155px] w-[200px] rounded-[24px] border border-[rgb(var(--accent)/0.12)] bg-[rgb(var(--accent)/0.035)] shadow-[0_20px_60px_rgb(var(--accent)/0.04)] lg:block"
        >
          <div className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl bg-[rgb(var(--accent)/0.08)]">
            <Award size={16} strokeWidth={1.7} className="text-[rgb(var(--accent))]" />
          </div>

          <div className="absolute bottom-6 left-5 right-5">
            <div className="h-px w-[75%] bg-[rgb(var(--color-border)/0.55)]" />
            <div className="mt-3 h-px w-[55%] bg-[rgb(var(--color-border)/0.45)]" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -10, 0], rotate: [-4, -1, -4] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-[8%] left-[10%] hidden h-[135px] w-[190px] rounded-[22px] border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.28)] lg:block dark:border-white/5"
        >
          <div className="absolute left-5 top-5 flex h-8 w-8 items-center justify-center rounded-lg bg-[rgb(var(--secondary)/0.07)]">
            <BookOpen size={14} strokeWidth={1.7} className="text-[rgb(var(--secondary))]" />
          </div>

          <div className="absolute bottom-5 left-5 right-5">
            <div className="h-px bg-[rgb(var(--color-border)/0.5)]" />
            <div className="mt-3 h-px w-[68%] bg-[rgb(var(--color-border)/0.4)]" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 12, 0], rotate: [5, 2, 5] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[10%] right-[8%] hidden h-[165px] w-[135px] rounded-[22px] border border-[rgb(var(--secondary)/0.1)] bg-[rgb(var(--surface)/0.3)] lg:block dark:border-white/5"
        >
          <div className="mx-auto mt-6 flex h-10 w-10 items-center justify-center rounded-xl bg-[rgb(var(--secondary)/0.08)]">
            <GraduationCap size={17} strokeWidth={1.7} className="text-[rgb(var(--secondary))]" />
          </div>

          <div className="mx-5 mt-5 h-px bg-[rgb(var(--color-border)/0.5)]" />
          <div className="mx-5 mt-3 h-px w-[65%] bg-[rgb(var(--color-border)/0.4)]" />
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-[18%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[rgb(var(--secondary)/0.025)] blur-[130px]"
        />

        <motion.div
          animate={{ scale: [1, 0.95, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-8%] right-[20%] h-[320px] w-[320px] rounded-full bg-[rgb(var(--accent)/0.025)] blur-[120px]"
        />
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
            {t.education.header.start}{" "}
            <span className="text-[rgb(var(--secondary))]">
              {t.education.header.technical}
            </span>{" "}
            {t.education.header.connector}{" "}
            <span className="text-[rgb(var(--accent))]">
              {t.education.header.product}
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
            {t.education.header.description}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[rgb(var(--secondary))] to-transparent"
          />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ y: [0, -4, 0], rotate: [0, -2, 2, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgb(var(--secondary)/0.1)] text-[rgb(var(--secondary))]"
              >
                <GraduationCap size={18} strokeWidth={1.8} />
              </motion.div>

              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--secondary))]">
                  {t.education.degree}
                </p>

                <h3 className="mt-0.5 text-[20px] font-semibold tracking-[-0.025em]">
                  {t.education.degreeLabel}
                </h3>
              </div>
            </div>

            <div className="relative mt-7">
              <motion.div
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-6 left-[15px] top-6 w-px origin-top bg-gradient-to-b from-[rgb(var(--secondary)/0.4)] via-[rgb(var(--color-border))] to-[rgb(var(--accent)/0.3)]"
              />

              <div className="space-y-3">
                {education.map((item, index) => {
                  const isOpen = openEducation === item.id
                  const statusLabel =
                    item.status === "completed"
                      ? t.education.status.completed
                      : t.education.status.ongoing

                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.55, delay: index * 0.06 }}
                      className="relative pl-[44px]"
                    >
                      <motion.div
                        animate={{
                          scale: isOpen ? 1.18 : 1,
                          backgroundColor: isOpen
                            ? "rgb(var(--secondary))"
                            : "rgb(var(--color-border))",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 20,
                        }}
                        className="absolute left-[9px] top-[29px] z-10 h-[13px] w-[13px] rounded-full border-[3px] border-[rgb(var(--color-bg))] shadow-[0_0_0_3px_rgb(var(--color-bg))]"
                      />

                      <motion.div
                        animate={{ y: isOpen ? -2 : 0 }}
                        className={`overflow-hidden rounded-[20px] border transition-all duration-300 dark:border-white/10 ${
                          isOpen
                            ? "border-[rgb(var(--secondary)/0.2)] bg-[rgb(var(--surface))] shadow-[0_16px_45px_rgb(var(--primary)/0.055)]"
                            : "border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.55)] hover:border-[rgb(var(--secondary)/0.15)]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenEducation(isOpen ? null : item.id)
                          }
                          aria-expanded={isOpen}
                          className="group flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[rgb(var(--accent))]">
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              <span className="h-1 w-1 rounded-full bg-[rgb(var(--color-border))]" />

                              <span className="text-[10px] text-[rgb(var(--color-text-muted))]">
                                {item.startYear} — {item.endYear}
                              </span>
                            </div>

                            <h4 className="mt-2 text-[17px] font-semibold leading-snug tracking-[-0.025em] text-[rgb(var(--color-text))] transition-colors group-hover:text-[rgb(var(--secondary))] sm:text-[18px]">
                              {item.degree} {t.education.degreeConnector} {item.field}
                            </h4>

                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              <span className="text-[11px] text-[rgb(var(--color-text-muted))]">
                                {item.institution}
                              </span>

                              <span className="h-1 w-1 rounded-full bg-[rgb(var(--color-border))]" />

                              <span
                                className={`rounded-full px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.1em] ${
                                  item.status === "completed"
                                    ? "bg-[rgb(var(--secondary)/0.08)] text-[rgb(var(--secondary))]"
                                    : "bg-[rgb(var(--accent)/0.09)] text-[rgb(var(--accent))]"
                                }`}
                              >
                                {statusLabel}
                              </span>
                            </div>
                          </div>

                          <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border dark:border-white/10 ${
                              isOpen
                                ? "border-[rgb(var(--secondary)/0.15)] bg-[rgb(var(--secondary)/0.08)] text-[rgb(var(--secondary))]"
                                : "border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))]"
                            }`}
                          >
                            <ChevronDown size={16} strokeWidth={1.8} />
                          </motion.div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && item.highlights?.length ? (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                height: {
                                  duration: 0.4,
                                  ease: [0.22, 1, 0.36, 1],
                                },
                                opacity: {
                                  duration: 0.25,
                                },
                              }}
                              className="overflow-hidden"
                            >
                              <div className="border-t border-[rgb(var(--color-border))] px-5 pb-5 pt-5 dark:border-white/10">
                                <div className="flex items-center gap-2">
                                  <BookOpen
                                    size={13}
                                    strokeWidth={1.8}
                                    className="text-[rgb(var(--secondary))]"
                                  />

                                  <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[rgb(var(--secondary))]">
                                    {t.education.details}
                                  </p>
                                </div>

                                <div className="mt-4 space-y-3">
                                  {item.highlights.map((topic, topicIndex) => (
                                    <motion.div
                                      key={`${topic}-${topicIndex}`}
                                      initial={{ opacity: 0, x: -6 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{
                                        delay: topicIndex * 0.04,
                                      }}
                                      className="flex items-start gap-3 text-[12px] leading-6 text-[rgb(var(--color-text-muted))] sm:text-[13px]"
                                    >
                                      <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[rgb(var(--accent))]" />
                                      <span>{topic}</span>
                                    </motion.div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </motion.div>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.7,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ y: [0, -4, 0], rotate: [0, 2, -2, 0] }}
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]"
              >
                <Award size={18} strokeWidth={1.8} />
              </motion.div>

              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--accent))]">
                  {t.education.certificatesLabel}
                </p>

                <h3 className="mt-0.5 text-[20px] font-semibold tracking-[-0.025em]">
                  {t.education.certificatesSection}
                </h3>
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {certificates.map((certificate, index) => {
                const isOpen = openCertificate === certificate.id

                return (
                  <motion.article
                    key={certificate.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(index * 0.05, 0.2),
                    }}
                    whileHover={{ y: -3 }}
                    className={`overflow-hidden rounded-[18px] border transition-all duration-300 dark:border-white/10 ${
                      isOpen
                        ? "border-[rgb(var(--accent)/0.2)] bg-[rgb(var(--surface))] shadow-[0_12px_35px_rgb(var(--primary)/0.045)]"
                        : "border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.52)] hover:border-[rgb(var(--accent)/0.15)]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenCertificate(
                          isOpen ? null : certificate.id,
                        )
                      }
                      aria-expanded={isOpen}
                      className="group flex w-full cursor-pointer items-start justify-between gap-3 p-4 text-left"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[rgb(var(--accent))]">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="text-[9px] text-[rgb(var(--color-text-muted))]">
                            {certificate.year}
                          </span>
                        </div>

                        <h4 className="mt-2 text-[14px] font-semibold leading-5 text-[rgb(var(--color-text))] transition-colors group-hover:text-[rgb(var(--accent))]">
                          {certificate.title}
                        </h4>

                        <p className="mt-1.5 text-[10px] leading-5 text-[rgb(var(--color-text-muted))]">
                          {certificate.institution}
                          {certificate.workload &&
                            ` · ${certificate.workload}`}
                        </p>
                      </div>

                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[rgb(var(--color-text-muted))]"
                      >
                        <ChevronDown size={15} strokeWidth={1.8} />
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && certificate.skills?.length ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: {
                              duration: 0.35,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: {
                              duration: 0.2,
                            },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[rgb(var(--color-border))] px-4 pb-4 pt-4 dark:border-white/10">
                            <div className="flex flex-wrap gap-2">
                              {certificate.skills.map((skill) => (
                                <motion.span
                                  key={skill}
                                  whileHover={{ y: -2 }}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-[rgb(var(--accent)/0.075)] px-2.5 py-1.5 text-[9px] font-medium text-[rgb(var(--accent))]"
                                >
                                  <Check size={10} strokeWidth={2} />
                                  {skill}
                                </motion.span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </motion.article>
                )
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-14 flex items-center justify-center gap-3"
        >
          <motion.div
            animate={{
              rotate: [0, 8, -8, 0],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Sparkles
              size={13}
              strokeWidth={1.8}
              className="text-[rgb(var(--accent))]"
            />
          </motion.div>

          <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-[rgb(var(--color-text-muted))]">
            {t.education.continuous}
          </p>
        </motion.div>
      </div>
    </section>
  )
}