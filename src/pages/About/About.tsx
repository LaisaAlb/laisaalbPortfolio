import { ArrowDownRight, Code2, Layers3, Sparkles, UserRound } from "lucide-react"
import { motion, type MotionProps } from "framer-motion"
import profileImg from "../../assets/images/laisaFoto1.png"
import SocialActions from "../../components/SocialActions/SocialActions"
import { useLanguage } from "../../contexts/LanguageContext"

const fadeIn = (x = 0, y = 18, delay = 0): MotionProps => ({
  initial: { opacity: 0, x, y },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: {
    duration: 0.8,
    delay,
    ease: [0.22, 1, 0.36, 1],
  },
})

const pillarSpring = {
  type: "spring" as const,
  stiffness: 280,
  damping: 20,
}

interface ProfilePillarProps {
  icon: React.ReactNode
  title: string
  description: string
  iconClassName: string
  hoverClassName: string
}

function ProfilePillar({
  icon,
  title,
  description,
  iconClassName,
  hoverClassName,
}: ProfilePillarProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={pillarSpring}
      className={`rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.72)] p-4 backdrop-blur-xl transition-colors dark:border-white/10 ${hoverClassName}`}
    >
      <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${iconClassName}`}>
        {icon}
      </div>

      <p className="mt-4 text-[11px] font-semibold text-[rgb(var(--color-text))]">
        {title}
      </p>

      <p className="mt-1 text-[10px] leading-5 text-[rgb(var(--color-text-muted))]">
        {description}
      </p>
    </motion.div>
  )
}

function AboutBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        animate={{ x: [0, 25, 0], y: [0, -18, 0] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-12%] top-[10%] hidden h-[380px] w-[380px] rounded-full bg-[rgb(var(--secondary)/0.04)] blur-[130px] lg:block"
      />

      <motion.div
        animate={{ x: [0, -18, 0], y: [0, 20, 0] }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-10%] right-[-8%] hidden h-[330px] w-[330px] rounded-full bg-[rgb(var(--accent)/0.045)] blur-[120px] lg:block"
      />

      <div className="absolute inset-0 hidden opacity-[0.07] [background-image:linear-gradient(to_right,rgb(var(--color-border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--color-border)/0.35)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_72%)] dark:opacity-[0.03] lg:block" />
    </div>
  )
}

function MobileProfileBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden lg:hidden"
    >
      <motion.img
        src={profileImg}
        alt=""
        initial={{ opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 0.88, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 h-full w-full object-cover object-left contrast-110 saturate-110"
      />

      <div className="absolute inset-0 bg-[rgb(var(--color-bg)/0.2)]" />

      <div className="absolute inset-0 bg-gradient-to-l from-[rgb(var(--color-bg)/0.92)] via-[rgb(var(--color-bg)/0.66)] to-[rgb(var(--color-bg)/0.28)]" />

      <div className="absolute inset-0 bg-gradient-to-b from-[rgb(var(--color-bg)/0.58)] via-[rgb(var(--color-bg)/0.3)] to-[rgb(var(--color-bg)/0.9)]" />

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.25, 0.42, 0.25],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[12%] left-[-18%] h-[380px] w-[380px] rounded-full bg-[rgb(var(--secondary)/0.06)] blur-[110px]"
      />

      <motion.div
        animate={{
          scale: [1, 0.95, 1],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-12%] left-[10%] h-[280px] w-[280px] rounded-full bg-[rgb(var(--accent)/0.04)] blur-[100px]"
      />
    </div>
  )
}

export default function AboutSection() {
  const { t } = useLanguage()

  function goToContact() {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    })
  }

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[rgb(var(--color-bg))] px-5 py-20 text-[rgb(var(--color-text))] sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16"
    >
      <AboutBackground />
      <MobileProfileBackground />

      <div className="relative z-10 mx-auto max-w-[1280px]">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
          <motion.div
            {...fadeIn(-30, 20)}
            className="relative mx-auto hidden w-full max-w-[420px] lg:block lg:mx-0"
          >
            <motion.div
              animate={{
                rotate: [-2, 1.5, -2],
                y: [0, -8, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-3 translate-x-5 translate-y-5 rounded-[34px] border border-[rgb(var(--secondary)/0.14)] bg-[rgb(var(--secondary)/0.055)]"
            />

            <div className="relative overflow-hidden rounded-[32px] border border-[rgb(var(--color-border))] bg-[rgb(var(--surface))] shadow-[0_30px_80px_rgb(var(--primary)/0.1)] dark:border-white/10">
              <img
                src={profileImg}
                alt={t.about.imageAlt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-center"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/22 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 rounded-xl border border-white/15 bg-[#0B1220]/45 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-xl">
                {t.about.imageTag}
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 -right-3 rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.88)] px-4 py-3 shadow-[0_18px_50px_rgb(var(--primary)/0.09)] backdrop-blur-xl dark:border-white/10"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]">
                  <Sparkles size={16} strokeWidth={1.8} />
                </div>

                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-[rgb(var(--color-text-muted))]">
                    {t.about.approach.label}
                  </p>

                  <p className="mt-0.5 text-xs font-semibold text-[rgb(var(--color-text))]">
                    {t.about.approach.title}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div {...fadeIn(30, 18, 0.08)} className="relative">
            <div className="flex items-center gap-2">
              <UserRound
                size={14}
                strokeWidth={1.8}
                className="text-[rgb(var(--secondary))]"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[rgb(var(--color-text-muted))]">
                {t.about.greeting}
              </span>
            </div>

            <h2 className="mt-5 max-w-[720px] text-[clamp(2.25rem,4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-[rgb(var(--color-text))]">
              {t.about.title}{" "}
              <span className="text-[rgb(var(--secondary))]">
                {t.about.name}
              </span>
              .
            </h2>

            <div className="mt-7 max-w-[680px] space-y-4">
              <p className="text-[14px] font-semibold leading-7 text-[rgb(var(--color-text))] sm:text-[15px] sm:font-normal sm:text-[rgb(var(--color-text-muted))]">
                {t.about.p1}
              </p>

              <p className="text-[14px] font-semibold leading-7 text-[rgb(var(--color-text))] sm:text-[15px] sm:font-normal sm:text-[rgb(var(--color-text-muted))]">
                {t.about.p2}
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <ProfilePillar
                icon={<Code2 size={16} strokeWidth={1.8} />}
                title={t.about.pillars.engineering.title}
                description={t.about.pillars.engineering.description}
                iconClassName="bg-[rgb(var(--secondary)/0.1)] text-[rgb(var(--secondary))]"
                hoverClassName="hover:border-[rgb(var(--secondary)/0.25)]"
              />

              <ProfilePillar
                icon={<Layers3 size={16} strokeWidth={1.8} />}
                title={t.about.pillars.product.title}
                description={t.about.pillars.product.description}
                iconClassName="bg-[rgb(var(--primary)/0.08)] text-[rgb(var(--primary))] dark:text-[rgb(var(--color-text))]"
                hoverClassName="hover:border-[rgb(var(--primary)/0.25)]"
              />

              <ProfilePillar
                icon={<Sparkles size={16} strokeWidth={1.8} />}
                title={t.about.pillars.experience.title}
                description={t.about.pillars.experience.description}
                iconClassName="bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]"
                hoverClassName="hover:border-[rgb(var(--accent)/0.25)]"
              />
            </div>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <SocialActions />

              <button
                type="button"
                onClick={goToContact}
                className="group inline-flex cursor-pointer items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--color-text-muted))] transition-colors hover:text-[rgb(var(--accent))]"
              >
                {t.about.contact}

                <ArrowDownRight
                  size={14}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}