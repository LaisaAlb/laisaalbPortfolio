import { Briefcase, Award, Layers } from 'lucide-react'
import { Reveal, TextLink } from '../components/Editorial'
import { useContent } from '../content/useContent'
import { AuroraBackdrop, BlurText, SpotlightCard } from '../components/effects/ReactBits'
import { UiverseBadge, UiverseButton } from '../components/effects/Uiverse'

function ExperienceEntry({ id, item, c, t }) {
  return (
    <SpotlightCard
      as="article"
      className="experience-entry uv-exp-card"
      id={`experiencia-${id}`}
      spotlightColor={id === 1 || id === 3 ? 'rgba(91, 192, 222, 0.14)' : 'rgba(217, 119, 6, 0.14)'}
    >
      <Reveal className="experience-aside">
        <p className="date-label">{item.period || c.unknownPeriod}</p>
        {item.type && <p className="experience-type">{item.type}</p>}
        {item.location && <p className="experience-location">{item.location}</p>}
      </Reveal>
      <Reveal className="experience-body">
        <p className="eyebrow">{item.company}</p>
        <h3 className="experience-role">{item.role}</h3>
        <div className="experience-contribution">
          <h4 className="eyebrow">{c.contribution}</h4>
          <p>{item.results[0]}</p>
        </div>
        <div className="skill-badges" style={{ marginBottom: '16px' }}>
          {item.technologies.map(tech => (
            <UiverseBadge key={tech} label={tech} tone={id === 1 || id === 3 ? 'cyan' : 'amber'} />
          ))}
        </div>
        {id === 1 && <TextLink to="/#projeto-5">SIAGI</TextLink>}
        {id === 2 && <TextLink to="/#projeto-7">Voz do Olhar</TextLink>}
        <details className="editorial-details">
          <summary>
            {c.moreExperience}
            <span aria-hidden="true">+</span>
          </summary>
          <div>
            <p className="experience-about">{item.about}</p>
            <h4 className="eyebrow">{t.experience.labels.activities}</h4>
            <ul className="responsibility-list">
              {item.activities.map(activity => (
                <li key={activity}>{activity}</li>
              ))}
            </ul>
            <h4 className="eyebrow">{t.experience.labels.results}</h4>
            <ul>
              {item.results.slice(1).map(result => (
                <li key={result}>{result}</li>
              ))}
            </ul>
            <p className="experience-skills">{item.skills.join(' · ')}</p>
          </div>
        </details>
      </Reveal>
    </SpotlightCard>
  )
}

export default function Experiencias() {
  const { c, t } = useContent()

  return (
    <>
      {/* HERO DE EXPERIÊNCIAS */}
      <header className="subpage-hero subpage-hero--cyan">
        <AuroraBackdrop variant="cyan" />
        <div className="container subpage-hero-grid">
          <Reveal className="subpage-hero-copy">
            <h1 className="display-heading">
              {c.experienceTitle.map(line => (
                <span key={line}>
                  <BlurText text={line} />
                </span>
              ))}
            </h1>
            <p className="page-intro">{c.experienceIntro}</p>
            <div className="subpage-hero-actions">
              <UiverseButton href="#trajetoria" variant="cyan">
                {c.professional}
              </UiverseButton>
              <TextLink to="/#projetos">{c.projectsCTA}</TextLink>
            </div>
          </Reveal>

          <Reveal className="subpage-hero-cards" delay={0.1}>
            <SpotlightCard className="hero-stat-card" spotlightColor="rgba(91, 192, 222, 0.2)">
              <Briefcase size={20} className="stat-icon stat-icon--cyan" aria-hidden="true" />
              <span className="stat-value">Direito Ágil®</span>
              <span className="stat-label">{t.experience.items[1].role} · SIAGI</span>
            </SpotlightCard>
            <SpotlightCard className="hero-stat-card" spotlightColor="rgba(217, 119, 6, 0.2)">
              <Award size={20} className="stat-icon stat-icon--amber" aria-hidden="true" />
              <span className="stat-value">APAE · Voz do Olhar</span>
              <span className="stat-label">{t.experience.items[2].role}</span>
            </SpotlightCard>
            <SpotlightCard className="hero-stat-card" spotlightColor="rgba(91, 192, 222, 0.2)">
              <Layers size={20} className="stat-icon stat-icon--cyan" aria-hidden="true" />
              <span className="stat-value">Full Stack & PO</span>
              <span className="stat-label">G3 - Soluções em Tecnologia · Secretaria da Mulher (SPM)</span>
            </SpotlightCard>
          </Reveal>
        </div>
      </header>

      {/* TRAJETÓRIA PROFISSIONAL */}
      <div className="container timeline section-space" id="trajetoria">
        {[
          [c.professional, [1, 3]],
          [c.collaborative, [2, 4]],
        ].map(([title, ids], index) => (
          <section className="experience-group" key={title} aria-labelledby={`experience-group-${index}`}>
            <Reveal>
              <h2 className="experience-group-heading" id={`experience-group-${index}`}>
                {title}
              </h2>
            </Reveal>
            {ids.map(id => (
              <ExperienceEntry key={id} id={id} item={t.experience.items[id]} c={c} t={t} />
            ))}
          </section>
        ))}
      </div>
    </>
  )
}
