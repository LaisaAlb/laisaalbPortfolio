import { ArrowRight, Mail, BriefcaseBusiness, Code2, Boxes } from "lucide-react"
import { AnimatePresence, motion, type Variants } from "framer-motion"
import { useEffect, useState } from "react"
import laisaAvatar from "../../assets/images/avatar2.png"
import SocialActions from "../../components/SocialActions/SocialActions"
import { useLanguage } from "../../contexts/LanguageContext"

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
}

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function RotatingRole({ roles }: { roles: readonly string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    setIndex(0)
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length)
    }, 2400)
    return () => window.clearInterval(interval)
  }, [roles])

  return (
    <div className="relative flex h-[18px] min-w-[170px] items-center overflow-hidden sm:min-w-[215px]">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={roles[index]}
          initial={{ y: "120%", opacity: 0, filter: "blur(3px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-120%", opacity: 0, filter: "blur(3px)" }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-[9px] font-semibold uppercase leading-none tracking-[0.16em] text-[rgb(var(--secondary))] sm:text-[10px] sm:tracking-[0.19em]">
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

export default function HeroSection() {
  const { t } = useLanguage()

  function scrollToProjects() {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
    })
  }

  function scrollToContact() {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-[rgb(var(--color-bg))] pt-[36px] text-[rgb(var(--color-text))]">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden lg:hidden"
      >
        <motion.img
          initial={{ opacity: 0, scale: 1.04, y: 24 }}
          animate={{
            opacity: [0, 0.34, 0.34, 0.34],
            scale: [1.04, 1, 1.008, 1],
            y: [24, 0, -7, 0],
            rotate: [0, 0, 0.35, 0],
          }}
          transition={{
            opacity: { duration: 1 },
            scale: {
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            },
            y: {
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            },
            rotate: {
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          src={laisaAvatar}
          alt=""
          className="absolute bottom-0 right-[-26%] h-[74%] w-auto max-w-none object-contain sm:right-[-10%] sm:h-[82%] md:right-[-2%] md:h-[86%] dark:opacity-[0.2]"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[rgb(var(--color-bg))] from-[0%] via-[rgb(var(--color-bg)/0.92)] via-[44%] to-[rgb(var(--color-bg)/0.2)] to-[100%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgb(var(--color-bg)/0.72)] via-transparent to-[rgb(var(--color-bg)/0.94)]" />

        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.5, 0.85, 0.5],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[12%] right-[-22%] h-[420px] w-[420px] rounded-full bg-[rgb(var(--secondary)/0.08)] blur-[100px]"
        />

        <motion.div
          animate={{
            scale: [1, 0.94, 1.04, 1],
            x: [0, -10, 4, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-12%] right-[8%] h-[300px] w-[300px] rounded-full bg-[rgb(var(--accent)/0.07)] blur-[110px]"
        />
      </div>

      {/* DESKTOP BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgb(var(--color-border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--color-border)/0.35)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(ellipse_at_center,black_4%,transparent_72%)] dark:opacity-[0.07]" />

        <motion.div
          animate={{
            x: [0, 30, -15, 0],
            y: [0, -20, 20, 0],
            scale: [1, 1.04, 0.98, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-0 top-[4%] hidden h-[500px] w-[500px] rounded-full bg-[rgb(var(--secondary)/0.065)] blur-[145px] lg:block"
        />

        <motion.div
          animate={{
            x: [0, -25, 20, 0],
            y: [0, 25, -15, 0],
            scale: [1, 0.97, 1.03, 1],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-10%] right-0 hidden h-[520px] w-[520px] rounded-full bg-[rgb(var(--accent)/0.075)] blur-[145px] lg:block"
        />

        <div className="absolute right-[-8%] top-[14%] hidden h-[560px] w-[560px] rounded-full bg-[rgb(var(--color-bg-secondary)/0.9)] lg:block" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-76px)] w-full max-w-[1440px] grid-cols-1 items-center px-5 py-12 sm:px-8 sm:py-14 lg:min-h-[calc(100vh-76px)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-4 lg:px-12 lg:py-8 xl:px-16">
        {/* LEFT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="relative z-20 max-w-[760px]"
        >
          <motion.div
            variants={itemVariants}
            className="mb-6 inline-flex h-[36px] items-center gap-3 rounded-full border border-[rgb(var(--secondary)/0.15)] bg-[rgb(var(--surface)/0.55)] px-4 shadow-[0_8px_28px_rgb(var(--secondary)/0.04)] backdrop-blur-md sm:bg-[rgb(var(--secondary)/0.06)] lg:backdrop-blur-none"
          >
            <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[rgb(var(--secondary)/0.35)]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[rgb(var(--secondary))]" />
            </span>

            <RotatingRole roles={t.hero.rotatingRoles} />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="max-w-[760px] text-[clamp(2.55rem,11vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-[rgb(var(--color-text))] sm:text-[clamp(3rem,8vw,4.5rem)] lg:text-[clamp(3rem,3vw,4.5rem)]"
          >
            {t.hero.headline.beforeCode}{" "}
            <span className="text-[rgb(var(--secondary))]">
              {t.hero.headline.code}
            </span>
            ,{" "}
            <span className="text-[rgb(var(--primary))]">
              {t.hero.headline.product}
            </span>{" "}
            {t.hero.headline.connector}{" "}
            <span className="relative inline-block text-[rgb(var(--accent))]">
              {t.hero.headline.experience}

              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute bottom-[-4px] left-0 h-[3px] w-full origin-left rounded-full bg-[rgb(var(--accent)/0.4)]"
              />
            </span>
            .
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-[620px] text-[15px] leading-7 text-[rgb(var(--color-text-muted))] sm:mt-7 sm:text-[17px] sm:leading-8"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9"
          >
            <button
              type="button"
              onClick={scrollToProjects}
              className="group flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-[rgb(var(--primary))] px-5 text-sm font-semibold text-white shadow-[0_14px_34px_rgb(var(--primary)/0.17)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:text-white hover:shadow-[0_18px_42px_rgb(var(--primary)/0.22)] active:translate-y-0 sm:min-h-[54px] sm:px-7 dark:bg-[rgb(var(--secondary))] dark:hover:bg-blue-900"
            >
              {t.hero.actions.projects}

              <ArrowRight
                size={17}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button
              type="button"
              onClick={scrollToContact}
              className="group flex min-h-[52px] items-center justify-center gap-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.72)] px-5 text-sm font-semibold text-[rgb(var(--color-text))] shadow-[0_8px_24px_rgb(var(--primary)/0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgb(var(--secondary)/0.4)] hover:bg-[rgb(var(--surface))] sm:min-h-[54px] sm:px-7 dark:border-white/10"
            >
              {t.hero.actions.contact}
              <Mail
                size={16}
                strokeWidth={1.8}
                className="text-[rgb(var(--secondary))] transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-7 sm:mt-8"
          >
            <SocialActions
              showCv={false}
              showLabel={true}
              compact
            />
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <div className="relative hidden min-h-[650px] items-end justify-end lg:flex">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute bottom-[5%] left-[57%] h-[430px] w-[430px] -translate-x-1/2"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="relative h-full w-full rounded-full border border-[rgb(var(--secondary)/0.13)] dark:border-[rgb(var(--secondary)/0.12)]"
            >
              <span className="absolute left-1/2 top-[-4px] h-2 w-2 -translate-x-1/2 rounded-full bg-[rgb(var(--secondary))] shadow-[0_0_18px_rgb(var(--secondary)/0.55)]" />
              <span className="absolute bottom-[-3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[rgb(var(--accent))]" />
            </motion.div>
          </motion.div>

          <motion.div
            animate={{
              scale: [1, 1.045, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[11%] left-[57%] h-[345px] w-[345px] -translate-x-1/2 rounded-full bg-[rgb(var(--secondary)/0.07)] dark:bg-[rgb(var(--secondary)/0.08)]"
          />

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              rotate: [0, 5, 0],
              y: [0, -5, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-[7%] top-[13%] h-20 w-20 rounded-full border border-[rgb(var(--accent)/0.18)] bg-[rgb(var(--accent)/0.06)]"
          />

          {/* DEVELOPMENT CARD */}
          <motion.div
            initial={{
              opacity: 0,
              x: -25,
              y: 15,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
              delay: 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-[-2%] top-[20%] z-30 hidden xl:block"
          >
            <motion.div
              animate={{
                y: [0, -9, 0, 5, 0],
                rotate: [0, -0.6, 0, 0.4, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{
                y: -5,
                scale: 1.025,
              }}
              className="w-[210px] rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.82)] p-4 shadow-[0_18px_55px_rgb(var(--primary)/0.08)] backdrop-blur-xl dark:border-white/10"
            >
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{
                    rotate: [0, -4, 4, 0],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[rgb(var(--secondary)/0.1)] text-[rgb(var(--secondary))]"
                >
                  <Code2 size={18} strokeWidth={1.8} />
                </motion.div>

                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[rgb(var(--color-text-muted))]">
                    {t.hero.developmentCard.eyebrow}
                  </p>

                  <p className="mt-1 text-xs font-semibold">
                    {t.hero.developmentCard.title}
                  </p>
                </div>
              </div>

              <div className="mt-4 h-px w-full bg-[rgb(var(--color-border))]" />

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] text-[rgb(var(--color-text-muted))]">
                  {t.hero.developmentCard.engineering}
                </span>

                <span className="text-[10px] font-semibold text-[rgb(var(--secondary))]">
                  {t.hero.developmentCard.product}
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* PRODUCT ICON */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0,
              rotate: -20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            transition={{
              duration: 0.65,
              delay: 0.8,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            className="absolute right-[7%] top-[25%] z-30 flex h-12 w-12 items-center justify-center"
          >
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, 4, -2, 0],
              }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{
                scale: 1.12,
                rotate: 8,
              }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.8)] text-[rgb(var(--accent))] shadow-[0_15px_40px_rgb(var(--primary)/0.07)] backdrop-blur-xl dark:border-white/10"
            >
              <Boxes size={18} strokeWidth={1.8} />
            </motion.div>
          </motion.div>

          {/* AVATAR */}
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.94,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.95,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex items-end justify-center"
          >
            <motion.img
              animate={{
                y: [0, -10, 0],
                rotate: [0, 0.4, 0, -0.3, 0],
              }}
              transition={{
                y: {
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                rotate: {
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              src={laisaAvatar}
              alt={t.hero.imageAlt}
              className="max-h-[630px] w-auto max-w-[94%] object-contain drop-shadow-[0_35px_45px_rgba(33,58,103,0.14)]"
            />
          </motion.div>

          {/* AVAILABILITY */}
          <motion.div
            initial={{
              opacity: 0,
              x: 25,
              y: 15,
            }}
            animate={{
              opacity: 1,
              x: 0,
              y: 0,
            }}
            transition={{
              duration: 0.75,
              delay: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute bottom-[13%] right-[-2%] z-30"
          >
            <motion.div
              animate={{
                y: [0, 7, 0, -5, 0],
                rotate: [0, 0.3, 0, -0.3, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.1,
              }}
              whileHover={{
                y: -4,
                scale: 1.025,
              }}
              className="min-w-[230px] rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.84)] p-4 shadow-[0_20px_60px_rgb(var(--primary)/0.09)] backdrop-blur-xl dark:border-white/10"
            >
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]"
                >
                  <BriefcaseBusiness size={17} strokeWidth={1.8} />
                </motion.div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute h-full w-full animate-ping rounded-full bg-[rgb(var(--accent)/0.35)]" />
                      <span className="relative h-2 w-2 rounded-full bg-[rgb(var(--accent))]" />
                    </span>

                    <p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-[rgb(var(--accent))]">
                      {t.hero.availability.status}
                    </p>
                  </div>

                  <p className="mt-1 text-xs font-semibold">
                    {t.hero.availability.text}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* EXPERIENCE */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.7,
            }}
            className="absolute bottom-[3%] left-[5%] z-30"
          >
            <motion.div
              animate={{
                y: [0, -6, 0],
                x: [0, 2, 0],
              }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
              whileHover={{
                y: -4,
                scale: 1.03,
              }}
              className="rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.8)] px-4 py-3 shadow-[0_15px_45px_rgb(var(--primary)/0.06)] backdrop-blur-xl dark:border-white/10"
            >
              <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-[rgb(var(--color-text-muted))]">
                {t.hero.experienceCard.label}
              </p>

              <p className="mt-1 text-sm font-semibold text-[rgb(var(--primary))] dark:text-[rgb(var(--color-text))]">
                {t.hero.experienceCard.text}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-[5] h-24 w-full bg-gradient-to-t from-[rgb(var(--color-bg))] to-transparent"
      />
    </section>
  )
}