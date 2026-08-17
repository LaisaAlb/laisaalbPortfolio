import { ArrowUpRight, Code2, LayoutTemplate, Layers3, Sparkles, Accessibility } from "lucide-react"
import { motion } from "framer-motion"
import { useLanguage } from "../../contexts/LanguageContext"

const services = [
  {
    key: "websites",
    number: "01",
    icon: LayoutTemplate,
    accent: "secondary",
    tags: ["Landing Pages", "Websites", "E-commerce"],
  },
  {
    key: "applications",
    number: "02",
    icon: Code2,
    accent: "primary",
    tags: ["Web Apps", "APIs", "Integrações"],
  },
  {
    key: "product",
    number: "03",
    icon: Layers3,
    accent: "accent",
    tags: ["Produto", "UX", "Fluxos"],
  },
] as const

const accentStyles = {
  secondary: {
    icon: "bg-[rgb(var(--secondary)/0.1)] text-[rgb(var(--secondary))]",
    border: "hover:border-[rgb(var(--secondary)/0.28)]",
    number: "text-[rgb(var(--secondary))]",
    glow: "group-hover:bg-[rgb(var(--secondary)/0.06)]",
  },
  primary: {
    icon: "bg-[rgb(var(--primary)/0.08)] text-[rgb(var(--primary))] dark:text-[rgb(var(--color-text))]",
    border: "hover:border-[rgb(var(--primary)/0.22)]",
    number: "text-[rgb(var(--primary))] dark:text-[rgb(var(--secondary))]",
    glow: "group-hover:bg-[rgb(var(--primary)/0.045)]",
  },
  accent: {
    icon: "bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]",
    border: "hover:border-[rgb(var(--accent)/0.28)]",
    number: "text-[rgb(var(--accent))]",
    glow: "group-hover:bg-[rgb(var(--accent)/0.055)]",
  },
}

function ServicesBackground() {
  return (
    <div id="services" aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[rgb(var(--color-bg-secondary))] to-transparent" />

      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -25, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[-10%] top-[12%] h-[400px] w-[400px] rounded-full bg-[rgb(var(--secondary)/0.045)] blur-[135px]"
      />

      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 25, 0], scale: [1, 0.96, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-16%] right-[-8%] h-[380px] w-[380px] rounded-full bg-[rgb(var(--accent)/0.05)] blur-[125px]"
      />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute left-1/2 top-[24%] hidden h-[620px] w-[620px] -translate-x-1/2 rounded-full border border-dashed border-[rgb(var(--secondary)/0.07)] lg:block"
      />

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
        className="absolute left-1/2 top-[31%] hidden h-[470px] w-[470px] -translate-x-1/2 rounded-full border border-[rgb(var(--accent)/0.055)] lg:block"
      />

      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,rgb(var(--color-border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--color-border)/0.35)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_72%)] dark:opacity-[0.03]" />
    </div>
  )
}

export default function ServicesSection() {
  const { t } = useLanguage()

  function scrollToContact() {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[rgb(var(--color-bg-secondary))] px-5 pb-24 pt-10 text-[rgb(var(--color-text))] sm:px-8 sm:pb-28 lg:px-12 lg:pb-32 lg:pt-14 xl:px-16"
    >
      <ServicesBackground />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[760px] text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[rgb(var(--secondary)/0.12)] bg-[rgb(var(--surface)/0.55)] px-3.5 py-2 backdrop-blur-xl">
            <Sparkles size={13} strokeWidth={1.8} className="text-[rgb(var(--secondary))]" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--color-text-muted))]">
              {t.services.eyebrow}
            </span>
          </div>

          <h2 className="text-[clamp(2.15rem,3.6vw,3.9rem)] font-semibold leading-[1] tracking-[-0.05em]">
            {t.services.title.start}{" "}
            <span className="text-[rgb(var(--secondary))]">{t.services.title.highlight}</span>.
          </h2>

          <p className="mx-auto mt-5 max-w-[620px] text-[14px] leading-7 text-[rgb(var(--color-text-muted))] sm:text-[15px]">
            {t.services.description}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            const content = t.services.items[service.key]
            const styles = accentStyles[service.accent]

            return (
              <motion.article
                key={service.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-[24px] border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.68)] p-6 shadow-[0_16px_45px_rgb(var(--primary)/0.035)] backdrop-blur-xl transition-colors duration-300 dark:border-white/10 ${styles.border}`}
              >
                <div className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${styles.glow}`} />

                <div className="relative z-10">
                  <div className="flex items-start justify-between">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${styles.icon}`}>
                      <Icon size={19} strokeWidth={1.8} />
                    </div>

                    <span className={`text-[10px] font-semibold tracking-[0.15em] ${styles.number}`}>
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[19px] font-semibold tracking-[-0.03em] text-[rgb(var(--color-text))]">
                    {content.title}
                  </h3>

                  <p className="mt-3 min-h-[96px] text-[13px] leading-6 text-[rgb(var(--color-text-muted))]">
                    {content.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-secondary)/0.65)] px-2.5 py-1.5 text-[9px] font-medium text-[rgb(var(--color-text-muted))] dark:border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-6 overflow-hidden rounded-[26px] border border-[rgb(var(--accent)/0.16)] bg-[rgb(var(--surface)/0.7)] px-6 py-7 shadow-[0_18px_55px_rgb(var(--primary)/0.035)] backdrop-blur-xl dark:border-[rgb(var(--accent)/0.12)] sm:px-8 lg:px-9"
        >
          <motion.div
            animate={{ x: ["-20%", "120%"] }}
            transition={{ duration: 8, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 w-[180px] rotate-12 bg-gradient-to-r from-transparent via-[rgb(var(--accent)/0.045)] to-transparent blur-xl"
          />

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-[760px] items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]">
                <Accessibility size={20} strokeWidth={1.8} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--accent))]">
                    {t.services.differential.eyebrow}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[rgb(var(--color-border))]" />
                  <span className="text-[9px] font-medium uppercase tracking-[0.13em] text-[rgb(var(--color-text-muted))]">
                    {t.services.differential.label}
                  </span>
                </div>

                <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.03em] sm:text-[22px]">
                  {t.services.differential.title}
                </h3>

                <p className="mt-2 max-w-[690px] text-[13px] leading-6 text-[rgb(var(--color-text-muted))] sm:text-[14px]">
                  {t.services.differential.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToContact}
              className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg)/0.65)] px-4 text-[11px] font-semibold uppercase tracking-[0.11em] text-[rgb(var(--color-text))] transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgb(var(--secondary)/0.3)] hover:text-[rgb(var(--secondary))] dark:border-white/10 lg:self-center"
            >
              {t.services.contact}
              <ArrowUpRight
                size={14}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-24 w-full bg-gradient-to-b from-transparent to-[rgb(var(--color-bg))]" />
    </section>
  )
}