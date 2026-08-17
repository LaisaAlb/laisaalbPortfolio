import { useState, type FormEvent } from "react"
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { useLanguage } from "../../contexts/LanguageContext"
import { pt } from "../../i18n/pt"
import { en } from "../../i18n/en"
import { es } from "../../i18n/es"

const translations = { pt, en, es } as const

const EMAIL = "laisaa275@gmail.com"
const LINKEDIN = "https://www.linkedin.com/in/laisaalbdev"
const GITHUB = "https://github.com/LaisaAlb"
const WHATSAPP_NUMBER = "5581998857075"

function ContactBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ y: [0, -12, 0], x: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[4%] top-[17%] hidden rounded-[20px] border border-[rgb(var(--secondary)/0.1)] bg-[rgb(var(--surface)/0.24)] px-5 py-4 backdrop-blur-sm lg:block"
      >
        <div className="h-1.5 w-14 rounded-full bg-[rgb(var(--secondary)/0.15)]" />
        <div className="mt-3 h-1.5 w-24 rounded-full bg-[rgb(var(--color-border)/0.55)]" />
        <div className="mt-2 h-1.5 w-16 rounded-full bg-[rgb(var(--color-border)/0.4)]" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0], x: [0, -7, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[4%] top-[13%] hidden rounded-[20px] border border-[rgb(var(--accent)/0.12)] bg-[rgb(var(--accent)/0.03)] px-5 py-4 lg:block"
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[rgb(var(--accent))]" />
          <div className="h-1.5 w-16 rounded-full bg-[rgb(var(--accent)/0.14)]" />
        </div>

        <div className="mt-3 h-1.5 w-28 rounded-full bg-[rgb(var(--color-border)/0.45)]" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[12%] left-[7%] hidden rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.2)] px-5 py-4 dark:border-white/5 lg:block"
      >
        <div className="flex gap-1.5">
          {[0, 1, 2].map((item) => (
            <motion.span
              key={item}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: item * 0.18 }}
              className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--secondary)/0.5)]"
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.42, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-[45%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgb(var(--secondary)/0.025)] blur-[150px]"
      />
    </div>
  )
}

interface ContactLinkProps {
  href: string
  label: string
  value?: string
  icon: typeof Mail
  external?: boolean
}

function ContactLink({ href, label, value, icon: Icon, external }: ContactLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="group flex items-center justify-between gap-4 py-4"
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[rgb(var(--secondary)/0.08)] text-[rgb(var(--secondary))]">
          <Icon size={16} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <p className="text-[9px] font-medium uppercase tracking-[0.13em] text-[rgb(var(--color-text-muted))]">
            {label}
          </p>

          {value && (
            <p className="mt-0.5 truncate text-[12px] font-semibold text-[rgb(var(--color-text))]">
              {value}
            </p>
          )}
        </div>
      </div>

      <ArrowUpRight
        size={15}
        className="shrink-0 text-[rgb(var(--color-text-muted))] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[rgb(var(--secondary))]"
      />
    </a>
  )
}

export default function ContactSection() {
  const { language } = useLanguage()
  const t = translations[language].contact

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [feedback, setFeedback] = useState<"success" | "error" | null>(null)

  const content = {
    pt: {
      title: (
        <>
          Tem um projeto, desafio ou{" "}
          <span className="text-[rgb(var(--secondary))]">oportunidade</span>{" "}
          em mente?
        </>
      ),
      description:
        "Estou aberta a conversar sobre produtos, tecnologia, oportunidades e ideias que possam gerar impacto.",
      availability: "Aberta a oportunidades",
      direct: "Fale comigo diretamente",
      directDescription: "Prefere outro canal? Você também pode me encontrar por aqui.",
      email: "E-mail",
      linkedin: "LinkedIn",
      github: "GitHub",
      formTitle: "Vamos conversar.",
      formDescription:
        "Preencha os campos abaixo e eu preparo sua mensagem para continuar a conversa pelo WhatsApp.",
      name: "Nome",
      emailField: "E-mail",
      phone: "Telefone",
      optional: "Opcional",
      message: "Mensagem",
      required: "Nome, e-mail e mensagem são obrigatórios.",
      invalidEmail: "Informe um e-mail válido.",
      success: "Mensagem preparada. O WhatsApp foi aberto em uma nova aba.",
    },

    en: {
      title: (
        <>
          Have a project, challenge or{" "}
          <span className="text-[rgb(var(--secondary))]">opportunity</span>{" "}
          in mind?
        </>
      ),
      description:
        "I'm open to conversations about products, technology, opportunities and ideas that can create impact.",
      availability: "Open to opportunities",
      direct: "Contact me directly",
      directDescription: "Prefer another channel? You can also find me here.",
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
      formTitle: "Let's talk.",
      formDescription:
        "Fill in the fields below and I'll prepare your message so you can continue the conversation on WhatsApp.",
      name: "Name",
      emailField: "Email",
      phone: "Phone",
      optional: "Optional",
      message: "Message",
      required: "Name, email and message are required.",
      invalidEmail: "Enter a valid email address.",
      success: "Message prepared. WhatsApp was opened in a new tab.",
    },

    es: {
      title: (
        <>
          ¿Tienes un proyecto, desafío u{" "}
          <span className="text-[rgb(var(--secondary))]">oportunidad</span>{" "}
          en mente?
        </>
      ),
      description:
        "Estoy abierta a conversar sobre productos, tecnología, oportunidades e ideas que puedan generar impacto.",
      availability: "Abierta a oportunidades",
      direct: "Habla conmigo directamente",
      directDescription: "¿Prefieres otro canal? También puedes encontrarme aquí.",
      email: "Correo",
      linkedin: "LinkedIn",
      github: "GitHub",
      formTitle: "Hablemos.",
      formDescription:
        "Completa los campos y prepararé tu mensaje para continuar la conversación por WhatsApp.",
      name: "Nombre",
      emailField: "Correo",
      phone: "Teléfono",
      optional: "Opcional",
      message: "Mensaje",
      required: "Nombre, correo y mensaje son obligatorios.",
      invalidEmail: "Introduce un correo válido.",
      success: "Mensaje preparado. WhatsApp se abrió en una nueva pestaña.",
    },
  }

  const current = content[language as keyof typeof content] ?? content.pt

  const inputBase =
    "w-full rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg)/0.45)] px-4 py-3.5 pl-11 text-[13px] text-[rgb(var(--color-text))] outline-none transition-all duration-300 placeholder:text-[rgb(var(--color-text-muted)/0.65)] focus:border-[rgb(var(--secondary)/0.45)] focus:bg-[rgb(var(--surface))] focus:ring-4 focus:ring-[rgb(var(--secondary)/0.07)] dark:border-white/10"

  function clearFeedback() {
    if (feedback) setFeedback(null)
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback("error")
      return
    }

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

    if (!emailIsValid) {
      setFeedback("error")
      return
    }

    const whatsappMessageFn =
      typeof (t as any).whatsappMessage === "function"
        ? (t as any).whatsappMessage
        : (n: string, em: string, ph: string, msg: string) =>
            `Olá! Gostaria de entrar em contato.\n\nNome: ${n}\nEmail: ${em}\nTelefone: ${ph || "-"}\n\nMensagem:\n${msg}`

    const text = whatsappMessageFn(name, email, phone, message)
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

    window.open(url, "_blank", "noopener,noreferrer")
    setFeedback("success")
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[rgb(var(--color-bg-secondary))] px-5 py-20 text-[rgb(var(--color-text))] sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16"
    >
      <ContactBackground />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        {/* HEADER */}
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.35rem,4vw,4.35rem)] font-semibold leading-[0.98] tracking-[-0.055em]"
          >
            {current.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 max-w-[620px] text-[14px] leading-7 text-[rgb(var(--color-text-muted))] sm:text-[15px]"
          >
            {current.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-6 inline-flex items-center gap-3 rounded-full border border-[rgb(var(--accent)/0.14)] bg-[rgb(var(--accent)/0.06)] px-4 py-2.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-[rgb(var(--accent)/0.35)]" />
              <span className="relative h-2 w-2 rounded-full bg-[rgb(var(--accent))]" />
            </span>

            <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[rgb(var(--accent))]">
              {current.availability}
            </span>
          </motion.div>
        </div>

        {/* CONTACT */}
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.68fr_1.32fr] lg:items-start">
          {/* DIRECT */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[24px] border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.38)] p-6 backdrop-blur-xl dark:border-white/10"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[rgb(var(--secondary))]">
              {current.direct}
            </p>

            <p className="mt-3 text-[12px] leading-6 text-[rgb(var(--color-text-muted))]">
              {current.directDescription}
            </p>

            <div className="mt-5 divide-y divide-[rgb(var(--color-border))] dark:divide-white/10">
              <ContactLink
                href={`mailto:${EMAIL}`}
                icon={Mail}
                label={current.email}
                value={EMAIL}
              />

              <ContactLink
                href={LINKEDIN}
                icon={Linkedin}
                label={current.linkedin}
                external
              />

              <ContactLink
                href={GITHUB}
                icon={Github}
                label={current.github}
                external
              />
            </div>
          </motion.aside>

          {/* FORM */}
          <motion.form
            initial={{ opacity: 0, x: 20, y: 10 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-[28px] border border-[rgb(var(--color-border))] bg-[rgb(var(--surface)/0.72)] shadow-[0_24px_70px_rgb(var(--primary)/0.065)] backdrop-blur-xl dark:border-white/10"
          >
            {/* WINDOW HEADER */}
            <div className="flex items-center justify-between border-b border-[rgb(var(--color-border))] px-5 py-4 dark:border-white/10 sm:px-7">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              </div>

              <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[rgb(var(--color-text-muted))]">
                <MessageSquare size={13} strokeWidth={1.8} />
                WhatsApp
              </div>
            </div>

            <div className="p-5 sm:p-7 lg:p-8">
              <div>
                <h3 className="text-[24px] font-semibold tracking-[-0.035em] sm:text-[26px]">
                  {current.formTitle}
                </h3>

                <p className="mt-2 max-w-[520px] text-[12px] leading-6 text-[rgb(var(--color-text-muted))]">
                  {current.formDescription}
                </p>
              </div>

              <div className="mt-7 grid gap-4">
                <label>
                  <span className="mb-2 block text-[10px] font-semibold text-[rgb(var(--color-text))]">
                    {current.name}
                  </span>

                  <div className="relative">
                    <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[rgb(var(--color-text-muted))]" />

                    <input
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value)
                        clearFeedback()
                      }}
                      type="text"
                      autoComplete="name"
                      placeholder={t.placeholders.name}
                      className={inputBase}
                    />
                  </div>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label>
                    <span className="mb-2 block text-[10px] font-semibold text-[rgb(var(--color-text))]">
                      {current.emailField}
                    </span>

                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[rgb(var(--color-text-muted))]" />

                      <input
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value)
                          clearFeedback()
                        }}
                        type="email"
                        autoComplete="email"
                        placeholder={t.placeholders.email}
                        className={inputBase}
                      />
                    </div>
                  </label>

                  <label>
                    <span className="mb-2 flex items-center justify-between gap-2 text-[10px] font-semibold text-[rgb(var(--color-text))]">
                      {current.phone}

                      <span className="text-[8px] font-medium uppercase tracking-[0.1em] text-[rgb(var(--color-text-muted))]">
                        {current.optional}
                      </span>
                    </span>

                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[rgb(var(--color-text-muted))]" />

                      <input
                        value={phone}
                        onChange={(event) => {
                          setPhone(event.target.value)
                          clearFeedback()
                        }}
                        type="tel"
                        autoComplete="tel"
                        placeholder={t.placeholders.phone}
                        className={inputBase}
                      />
                    </div>
                  </label>
                </div>

                <label>
                  <span className="mb-2 block text-[10px] font-semibold text-[rgb(var(--color-text))]">
                    {current.message}
                  </span>

                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 h-4 w-4 text-[rgb(var(--color-text-muted))]" />

                    <textarea
                      value={message}
                      onChange={(event) => {
                        setMessage(event.target.value)
                        clearFeedback()
                      }}
                      placeholder={t.placeholders.message}
                      rows={5}
                      className={`${inputBase} resize-none`}
                    />
                  </div>
                </label>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[290px] text-[9px] leading-5 text-[rgb(var(--color-text-muted))]">
                  {current.required}
                </p>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-3 rounded-xl bg-[rgb(var(--primary))] px-6 text-[12px] font-semibold text-white shadow-[0_10px_30px_rgb(var(--primary)/0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[rgb(var(--primary-hover))] hover:shadow-[0_14px_36px_rgb(var(--primary)/0.2)] dark:bg-[rgb(var(--secondary))]"
                >
                  {t.button}

                  <Send
                    size={15}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </motion.button>
              </div>

              <AnimatePresence mode="wait">
                {feedback === "success" && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-500/10 px-3 py-2.5 text-[11px] text-[rgb(var(--color-text-muted))]"
                  >
                    <CheckCircle2 size={16} className="shrink-0 text-emerald-500" />
                    {current.success}
                  </motion.div>
                )}

                {feedback === "error" && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-5 flex items-center gap-2 rounded-xl bg-red-500/10 px-3 py-2.5 text-[11px] text-[rgb(var(--color-text-muted))]"
                  >
                    <AlertCircle size={16} className="shrink-0 text-red-500" />
                    {current.required}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}