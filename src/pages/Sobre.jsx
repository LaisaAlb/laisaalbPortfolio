import { Mail, Linkedin, Github, Phone, FileText, GraduationCap } from 'lucide-react'
import { Reveal, TextLink } from '../components/Editorial'
import { useContent } from '../content/useContent'
import { contact } from '../content/site'
import { AuroraBackdrop, BlurText, SpotlightCard } from '../components/effects/ReactBits'
import { UiverseButton, UiverseContactForm, CopyEmailButton } from '../components/effects/Uiverse'

export default function Sobre() {
  const { t, c, language } = useContent()

  return (
    <>
      {/* HERO SOBRE MIM */}
      <header className="subpage-hero subpage-hero--dual">
        <AuroraBackdrop variant="dual" />
        <div className="container about-opening">
          <div className="about-heading">
            <Reveal>
              <h1 className="display-heading">
                <BlurText text={c.aboutTitle.join(' ')} />
              </h1>
              <p className="about-lead">{c.personalIntro}</p>
              <div className="subpage-hero-actions">
                <UiverseButton href="#contato" variant="amber">
                  {c.contact}
                </UiverseButton>
                <TextLink href={`/cv/LaisaAlb-${language.toUpperCase()}.pdf`} target="_blank" rel="noopener noreferrer">
                  {c.curriculum}
                </TextLink>
              </div>
            </Reveal>
          </div>
          <figure className="about-photo image-reveal">
            <img
              src="/media/laisa-sobre-capa.webp"
              alt="Laísa Albuquerque"
              width="540"
              height="960"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </header>

      {/* MINHA HISTÓRIA */}
      <section className="container section-space">
        <SpotlightCard className="about-story uv-story-card" spotlightColor="rgba(217, 119, 6, 0.14)">
          <Reveal>
            <h2>{c.personalTitle}</h2>
          </Reveal>
          <Reveal className="prose">
            {c.personalStory.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </SpotlightCard>
      </section>

      {/* COMO TRABALHO */}
      <section className="approach-section container section-space">
        <Reveal>
          <h2 className="section-title">{c.approachTitle}</h2>
        </Reveal>
        <div className="approach-list">
          {c.approach.map(([title, text], i) => (
            <Reveal key={title} delay={i * 0.05}>
              <SpotlightCard className="approach-card" spotlightColor="rgba(91, 192, 222, 0.14)">
                <span className="entry-number">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ALÉM DAS TELAS */}
      <section className="container personal-section section-space">
        <div className="personal-grid">
          <figure className="personal-photo-frame image-reveal">
            <img
              src="/media/laisa-rio.webp"
              alt={c.outside}
              width="1024"
              height="768"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <Reveal className="personal-copy">
            <h2>{c.outside}</h2>
            <p>{c.outsideText}</p>
            <div className="personal-links">
              <TextLink to="/experiencias">{c.nav[1]}</TextLink>
              <TextLink to="/educacao">{c.nav[2]}</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SEÇÃO DE ENTRAR EM CONTATO */}
      <section className="contact-section section-space" id="contato" aria-labelledby="contact-heading">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            <p className="eyebrow accent-label">{t.contact.sectionTitle}</p>
            <h2 id="contact-heading" className="section-title">
              {t.contact.subtitle1} <span className="text-amber">{t.contact.subtitle3Highlight}</span>
            </h2>
            <p className="contact-lead">{t.contact.subtitle2}</p>
            <p className="contact-note">{t.contact.note}</p>

            <div className="contact-channels">
              <a href={`mailto:${contact.email}`} className="uv-channel-pill">
                <Mail size={16} aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
              <CopyEmailButton
                email={contact.email}
                label={language === 'en' ? 'Copy email' : language === 'es' ? 'Copiar correo' : 'Copiar e-mail'}
                copiedLabel={language === 'en' ? 'Copied!' : language === 'es' ? '¡Copiado!' : 'E-mail copiado!'}
              />
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="uv-channel-pill">
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a href={contact.github} target="_blank" rel="noopener noreferrer" className="uv-channel-pill">
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="uv-channel-pill">
                <Phone size={16} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a href={contact.lattes} target="_blank" rel="noopener noreferrer" className="uv-channel-pill">
                <GraduationCap size={16} aria-hidden="true" />
                <span>Lattes</span>
              </a>
              <a href={`/cv/LaisaAlb-${language.toUpperCase()}.pdf`} target="_blank" rel="noopener noreferrer" className="uv-channel-pill">
                <FileText size={16} aria-hidden="true" />
                <span>{c.curriculum}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SpotlightCard className="contact-form-card" spotlightColor="rgba(217, 119, 6, 0.14)">
              <UiverseContactForm
                copyContact={t.contact}
                whatsappUrl={contact.whatsapp}
                email={contact.email}
              />
            </SpotlightCard>
          </Reveal>
        </div>
      </section>
    </>
  )
}
