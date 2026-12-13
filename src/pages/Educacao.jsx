import { GraduationCap, BookOpen, ExternalLink } from 'lucide-react'
import { Reveal, TextLink } from '../components/Editorial'
import { useContent } from '../content/useContent'
import { contact } from '../content/site'
import { AuroraBackdrop, BlurText, SpotlightCard } from '../components/effects/ReactBits'
import { UiverseBadge, UiverseButton } from '../components/effects/Uiverse'

export default function Educacao() {
  const { t, c } = useContent()

  return (
    <>
      {/* HERO ACADÊMICA */}
      <header className="subpage-hero subpage-hero--amber">
        <AuroraBackdrop variant="amber" />
        <div className="container subpage-hero-grid">
          <Reveal className="subpage-hero-copy">
            <h1 className="display-heading">
              {c.educationTitle.map(line => (
                <span key={line}>
                  <BlurText text={line} />
                </span>
              ))}
            </h1>
            <p className="page-intro">{c.educationIntro}</p>
            <div className="subpage-hero-actions">
              <UiverseButton
                href={contact.lattes}
                target="_blank"
                rel="noopener noreferrer"
                variant="amber"
              >
                {c.lattesLabel}
              </UiverseButton>
              <TextLink href="#cursos">{t.education.certificatesSection}</TextLink>
            </div>
          </Reveal>

          <Reveal className="subpage-hero-cards" delay={0.1}>
            <SpotlightCard className="hero-stat-card" spotlightColor="rgba(217, 119, 6, 0.2)">
              <GraduationCap size={20} className="stat-icon stat-icon--amber" aria-hidden="true" />
              <span className="stat-value">Ciência da Computação</span>
              <span className="stat-label">UniFavip · 2023 — 2026 · {t.education.status.completed}</span>
            </SpotlightCard>
            <SpotlightCard className="hero-stat-card" spotlightColor="rgba(91, 192, 222, 0.2)">
              <BookOpen size={20} className="stat-icon stat-icon--cyan" aria-hidden="true" />
              <span className="stat-value">+267h</span>
              <span className="stat-label">{t.education.certificatesSection}</span>
            </SpotlightCard>
            <SpotlightCard className="hero-stat-card" spotlightColor="rgba(217, 119, 6, 0.2)">
              <ExternalLink size={20} className="stat-icon stat-icon--amber" aria-hidden="true" />
              <span className="stat-value">Plataforma Lattes</span>
              <span className="stat-label">{c.lattesNote}</span>
            </SpotlightCard>
          </Reveal>
        </div>
      </header>

      {/* FORMAÇÃO ACADÊMICA */}
      <section className="container section-space" aria-labelledby="degree-heading">
        <SpotlightCard className="education-section uv-edu-card" spotlightColor="rgba(217, 119, 6, 0.14)">
          <Reveal>
            <h2 id="degree-heading" className="eyebrow accent-label">
              {t.education.degreeLabel}
            </h2>
          </Reveal>
          <div>
            {t.education.items.map(item => (
              <Reveal key={item.id} className="degree-entry">
                <p className="date-label">
                  {item.startYear} — {item.endYear}{' '}
                  <span className="status-label">{t.education.status[item.status]}</span>
                </p>
                <p className="degree-type">{item.degree}</p>
                <h3>{item.field}</h3>
                <p className="institution">{item.institution}</p>
                <ul className="learning-list">
                  {item.highlights.map(highlight => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </SpotlightCard>
      </section>

      {/* PROJETOS & EXTENSÃO ACADÊMICA */}
      <section className="container section-space academic-projects-band" aria-labelledby="academic-proj-heading">
        <Reveal className="section-heading">
          <div>
            <h2 id="academic-proj-heading">{c.academicProjectsLabel}</h2>
            <p className="section-subtitle">{c.academicProjectsDesc}</p>
          </div>
          <TextLink href={contact.lattes} target="_blank" rel="noopener noreferrer">
            {c.lattesLabel}
          </TextLink>
        </Reveal>
        <div className="academic-cards-grid">
          <SpotlightCard className="academic-proj-card" spotlightColor="rgba(91, 192, 222, 0.16)">
            <p className="eyebrow">{c.researchProject.eyebrow}</p>
            <h3>{c.researchProject.title}</h3>
            <p>{c.researchProject.desc}</p>
            <p className="research-meta">{c.researchProject.meta}</p>
          </SpotlightCard>
          <SpotlightCard className="academic-proj-card" spotlightColor="rgba(217, 119, 6, 0.16)">
            <p className="eyebrow">2026 — Atual · UniFavip · APAE Caruaru</p>
            <h3>Voz do Olhar</h3>
            <p>{t.experience.items[2].about}</p>
            <TextLink to="/#projeto-7">{c.viewProject}</TextLink>
          </SpotlightCard>
          <SpotlightCard className="academic-proj-card" spotlightColor="rgba(91, 192, 222, 0.16)">
            <p className="eyebrow">2023 — 2024 · UniFavip · SPM</p>
            <h3>Secretaria da Mulher de Caruaru</h3>
            <p>{t.experience.items[4].about}</p>
            <TextLink to="/experiencias#experiencia-4">{c.relatedExperience}</TextLink>
          </SpotlightCard>
          <SpotlightCard className="academic-proj-card" spotlightColor="rgba(217, 119, 6, 0.16)">
            <p className="eyebrow">LTD · UniFavip · APAE</p>
            <h3>APAE - LTD - UNIFAVIP</h3>
            <p>{c.cases[1].overview}</p>
            <TextLink to="/#projeto-1">{c.viewProject}</TextLink>
          </SpotlightCard>
        </div>
      </section>

      {/* CURSOS COMPLEMENTARES & CERTIFICAÇÕES */}
      <section className="container section-space" id="cursos" aria-labelledby="certs-heading">
        <div className="certificates-section">
          <Reveal>
            <h2 id="certs-heading" className="eyebrow accent-label">
              {t.education.certificatesSection}
            </h2>
          </Reveal>
          <div className="certificates-list uv-cert-stack">
            {t.education.certificates.map((item, idx) => (
              <div
                key={item.id}
                className="uv-cert-stack-item"
                style={{ '--stack-index': idx }}
              >
                <SpotlightCard
                  className="certificate-entry uv-cert-card"
                  spotlightColor={idx % 2 === 0 ? 'rgba(91, 192, 222, 0.16)' : 'rgba(217, 119, 6, 0.16)'}
                >
                  <div className="uv-cert-stack-row">
                    <span className="uv-cert-stack-num">0{idx + 1}.</span>
                    <div className="uv-cert-stack-body">
                      <div className="certificate-meta">
                        <span>{item.institution}</span>
                        <span>
                          {item.year} · {item.workload}
                        </span>
                      </div>
                      <h3>{item.title}</h3>
                      <div className="skill-badges" style={{ marginTop: '12px' }}>
                        {item.skills.slice(0, 5).map(skill => (
                          <UiverseBadge key={skill} label={skill} tone={idx % 2 === 0 ? 'cyan' : 'amber'} />
                        ))}
                      </div>
                      <details className="editorial-details course-details">
                        <summary>
                          {c.courseDetails}
                          <span aria-hidden="true">+</span>
                        </summary>
                        <div>
                          <ul className="tech-list">
                            {item.skills.map(skill => (
                              <li key={skill}>{skill}</li>
                            ))}
                          </ul>
                        </div>
                      </details>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
