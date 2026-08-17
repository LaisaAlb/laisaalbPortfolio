import {
  BrainCircuit,
  Code2,
  Layers3,
  MessageSquareMore,
  Palette,
  Sparkles,
  Users,
} from "lucide-react"

import { motion, type MotionProps } from "framer-motion"

import { useLanguage } from "../../contexts/LanguageContext"

type Language = "pt" | "en" | "es"

const fadeInUp = (delay: number = 0): MotionProps => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function SkillsSection() {
  const { t, language } = useLanguage()

  if (!t?.skills) return null

  const content = {
    pt: {
      title: (
        <>
          Tecnologia é uma parte.{" "}
          <span className="text-[rgb(var(--secondary))]">Contexto</span>{" "}
          completa o trabalho.
        </>
      ),
      description:
        "Minha atuação combina engenharia de software, visão de produto e experiência do usuário para construir soluções mais completas.",
      engineering: {
        title: "Engenharia",
        description:
          "Tecnologias e práticas que utilizo para construir produtos escaláveis e bem estruturados.",
      },
      product: {
        title: "Produto & Experiência",
        description:
          "Conhecimentos que me ajudam a transformar requisitos em experiências mais claras e acessíveis.",
      },
      collaboration: {
        title: "Colaboração",
        description:
          "Competências que sustentam comunicação, organização e tomada de decisão em equipe.",
      },
    },

    en: {
      title: (
        <>
          Technology is one part.{" "}
          <span className="text-[rgb(var(--secondary))]">Context</span>{" "}
          completes the work.
        </>
      ),
      description:
        "My work combines software engineering, product thinking and user experience to build more complete digital solutions.",
      engineering: {
        title: "Engineering",
        description:
          "Technologies and practices I use to build scalable and well-structured products.",
      },
      product: {
        title: "Product & Experience",
        description:
          "Skills that help me turn requirements into clearer and more accessible experiences.",
      },
      collaboration: {
        title: "Collaboration",
        description:
          "Skills that support communication, organization and decision-making within teams.",
      },
    },

    es: {
      title: (
        <>
          La tecnología es una parte.{" "}
          <span className="text-[rgb(var(--secondary))]">El contexto</span>{" "}
          completa el trabajo.
        </>
      ),
      description:
        "Mi trabajo combina ingeniería de software, visión de producto y experiencia de usuario para construir soluciones digitales más completas.",
      engineering: {
        title: "Ingeniería",
        description:
          "Tecnologías y prácticas que utilizo para construir productos escalables y bien estructurados.",
      },
      product: {
        title: "Producto & Experiencia",
        description:
          "Conocimientos que me ayudan a transformar requisitos en experiencias más claras y accesibles.",
      },
      collaboration: {
        title: "Colaboración",
        description:
          "Competencias que sostienen la comunicación, organización y toma de decisiones en equipo.",
      },
    },
  }

  const current = content[language as Language] ?? content.pt

  const engineeringSkills = [
    "Angular",
    "TypeScript",
    "React",
    "JavaScript",
    "Node.js",
    "HTML5",
    "CSS / SCSS",
    "Tailwind CSS",
    "Prisma",
    "MySQL",
    "Git & GitHub",
  ]

  const productSkills = [
    "UX/UI Design",
    "Figma",
    "Acessibilidade",
    "Design System",
    "Product Thinking",
    "Regras de negócio",
  ]

  const collaborationSkills = [
    { icon: Users, label: t.skills.teamwork },
    { icon: MessageSquareMore, label: t.skills.communication },
    { icon: BrainCircuit, label: t.skills.problemSolving },
    { icon: Sparkles, label: t.skills.creativity },
  ]

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[rgb(var(--color-bg-secondary))] px-5 py-20 text-[rgb(var(--color-text))] sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16"
    >
      {/* BACKGROUND */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.12] dark:opacity-[0.06]">
          <svg className="h-full w-full" viewBox="0 0 1200 700" fill="none">
            <motion.path
              d="M80 180 L260 110 L420 230 L620 130 L810 240 L1060 140"
              stroke="rgb(var(--secondary))"
              strokeOpacity="0.16"
              strokeWidth="1"
              strokeDasharray="5 10"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            />

            <motion.path
              d="M120 500 L310 390 L500 510 L690 390 L870 500 L1100 390"
              stroke="rgb(var(--accent))"
              strokeOpacity="0.12"
              strokeWidth="1"
              strokeDasharray="4 12"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, delay: 0.15, ease: "easeInOut" }}
            />

            <motion.path
              d="M260 110 L310 390 M420 230 L500 510 M620 130 L690 390 M810 240 L870 500"
              stroke="rgb(var(--color-border))"
              strokeOpacity="0.35"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.3 }}
            />
          </svg>
        </div>

        {[
          { left: "7%", top: "24%", delay: 0 },
          { left: "21%", top: "14%", delay: 0.6 },
          { left: "35%", top: "31%", delay: 1.1 },
          { left: "51%", top: "17%", delay: 0.3 },
          { left: "67%", top: "33%", delay: 1.4 },
          { left: "86%", top: "19%", delay: 0.8 },
          { left: "10%", top: "70%", delay: 1.2 },
          { left: "26%", top: "55%", delay: 0.4 },
          { left: "42%", top: "73%", delay: 1.6 },
          { left: "57%", top: "55%", delay: 0.9 },
          { left: "73%", top: "71%", delay: 0.2 },
          { left: "91%", top: "55%", delay: 1.3 },
        ].map((node, index) => (
          <motion.span
            key={index}
            style={{ left: node.left, top: node.top }}
            animate={{ y: [0, -7, 0], scale: [1, 1.25, 1], opacity: [0.35, 0.8, 0.35] }}
            transition={{ duration: 4 + (index % 3), delay: node.delay, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute h-2 w-2 rounded-full ${index % 3 === 0
                ? "bg-[rgb(var(--accent))]"
                : "bg-[rgb(var(--secondary))]"
              }`}
          />
        ))}

        <motion.div
          animate={{ x: [-30, 30, -30], y: [0, -20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[15%] top-[25%] h-[260px] w-[260px] rounded-full bg-[rgb(var(--secondary)/0.035)] blur-[100px]"
        />

        <motion.div
          animate={{ x: [25, -25, 25], y: [0, 20, 0] }}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[5%] right-[12%] h-[240px] w-[240px] rounded-full bg-[rgb(var(--accent)/0.035)] blur-[100px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1180px]">
        {/* HEADER */}
        <div className="mx-auto flex max-w-[800px] flex-col items-center text-center">
          <motion.h2
            {...fadeInUp()}
            className="text-[clamp(2.15rem,3.5vw,3.8rem)] font-semibold leading-[1] tracking-[-0.05em]"
          >
            {current.title}
          </motion.h2>

          <motion.p
            {...fadeInUp(0.08)}
            className="mt-6 max-w-[650px] text-[14px] leading-7 text-[rgb(var(--color-text-muted))] sm:text-[15px]"
          >
            {current.description}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[rgb(var(--secondary))] to-transparent"
          />
        </div>

        {/* SKILLS */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

          {/* ENGINEERING */}
          <motion.article
            {...fadeInUp(0.08)}
            whileHover={{ y: -6 }}
            className="group rounded-[24px] border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.72)] p-6 shadow-[0_14px_42px_rgb(var(--primary)/0.035)] backdrop-blur-xl transition-colors hover:border-[rgb(var(--secondary)/0.22)] dark:border-white/10 sm:p-7"
          >
            <motion.div
              animate={{ y: [0, -4, 0], rotate: [0, -2, 2, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgb(var(--secondary)/0.1)] text-[rgb(var(--secondary))]"
            >
              <Code2 size={19} strokeWidth={1.8} />
            </motion.div>

            <h3 className="mt-6 text-[22px] font-semibold tracking-[-0.035em]">
              {current.engineering.title}
            </h3>

            <p className="mt-3 text-[12px] leading-6 text-[rgb(var(--color-text-muted))]">
              {current.engineering.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {engineeringSkills.map((skill, index) => (
                <motion.span
                  key={skill}
                  whileHover={{ y: -2, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`rounded-lg border px-3 py-2 text-[10px] font-medium ${index < 4
                      ? "border-[rgb(var(--secondary)/0.12)] bg-[rgb(var(--secondary)/0.08)] text-[rgb(var(--secondary))]"
                      : "border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-secondary)/0.65)] text-[rgb(var(--color-text-muted))] dark:border-white/10"
                    }`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.article>

          {/* PRODUCT */}
          <motion.article
            {...fadeInUp(0.14)}
            whileHover={{ y: -6 }}
            className="group rounded-[24px] border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.72)] p-6 shadow-[0_14px_42px_rgb(var(--primary)/0.035)] backdrop-blur-xl transition-colors hover:border-[rgb(var(--accent)/0.22)] dark:border-white/10 sm:p-7"
          >
            <motion.div
              animate={{ y: [0, -4, 0], rotate: [0, 2, -2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]"
            >
              <Palette size={19} strokeWidth={1.8} />
            </motion.div>

            <h3 className="mt-6 text-[22px] font-semibold tracking-[-0.035em]">
              {current.product.title}
            </h3>

            <p className="mt-3 text-[12px] leading-6 text-[rgb(var(--color-text-muted))]">
              {current.product.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {productSkills.map((skill, index) => (
                <motion.span
                  key={skill}
                  whileHover={{ y: -2, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`rounded-lg border px-3 py-2 text-[10px] font-medium ${index < 3
                      ? "border-[rgb(var(--accent)/0.12)] bg-[rgb(var(--accent)/0.08)] text-[rgb(var(--accent))]"
                      : "border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-secondary)/0.65)] text-[rgb(var(--color-text-muted))] dark:border-white/10"
                    }`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.article>

          {/* COLLABORATION */}
          <motion.article
            {...fadeInUp(0.2)}
            whileHover={{ y: -6 }}
            className="group rounded-[24px] border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.72)] p-6 shadow-[0_14px_42px_rgb(var(--primary)/0.035)] backdrop-blur-xl transition-colors hover:border-[rgb(var(--primary)/0.2)] dark:border-white/10 sm:p-7 md:col-span-2 lg:col-span-1"
          >
            <motion.div
              animate={{ y: [0, -4, 0], rotate: [0, -2, 2, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgb(var(--primary)/0.08)] text-[rgb(var(--primary))] dark:text-[rgb(var(--color-text))]"
            >
              <Layers3 size={19} strokeWidth={1.8} />
            </motion.div>

            <h3 className="mt-6 text-[22px] font-semibold tracking-[-0.035em]">
              {current.collaboration.title}
            </h3>

            <p className="mt-3 text-[12px] leading-6 text-[rgb(var(--color-text-muted))]">
              {current.collaboration.description}
            </p>

            <div className="mt-6 space-y-2">
              {collaborationSkills.map(({ icon: Icon, label }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 transition-colors hover:border-[rgb(var(--color-border))] hover:bg-[rgb(var(--color-bg-secondary)/0.5)] dark:hover:border-white/10"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[rgb(var(--secondary)/0.07)] text-[rgb(var(--secondary))]">
                    <Icon size={15} strokeWidth={1.7} />
                  </div>

                  <span className="text-[11px] font-medium text-[rgb(var(--color-text-muted))]">
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}