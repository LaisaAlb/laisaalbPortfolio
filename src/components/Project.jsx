import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { copy, projectMedia } from '../content/site'
import { Arrow, Reveal, TextLink } from './Editorial'

export function ProjectImage({ project, linked = false }) {
  const { language } = useLanguage()
  const c = copy[language]
  const media = projectMedia[project.id]
  if (!media) return null
  const className = `project-image ${media.portrait ? 'is-portrait' : ''}`
  const content = <><img src={media.src} width={media.width} height={media.height} alt={project.id === 5 ? c.imageNote : project.title} loading="lazy" decoding="async" /><span className="project-image-arrow"><Arrow /></span></>
  return linked
    ? <Link to={`/portfolio#projeto-${project.id}`} className={className} aria-label={`${c.viewProject}: ${project.title}`}>{content}</Link>
    : <a href={media.src} className={className} target="_blank" rel="noopener noreferrer" aria-label={`${c.viewImage}: ${project.title}`}>{content}</a>
}

export function ProjectPreview({ project, index }) {
  const { language } = useLanguage()
  const c = copy[language]
  return <Reveal className={`project-preview project-preview-${index}`}>
    <ProjectImage project={project} linked />
    <div className="project-preview-caption"><div><p className="eyebrow">{c.projectMeta[project.id][0]}</p><h3><Link to={`/portfolio#projeto-${project.id}`}>{project.title}</Link></h3></div><span className="project-index">0{index + 1}</span></div>
    <p className="muted">{c.cases[project.id].overview}</p>
  </Reveal>
}

export default function Project({ project, index }) {
  const { language } = useLanguage()
  const c = copy[language]
  const story = c.cases[project.id]
  const repository = project.id === 3 ? project.video : project.github
  const variant = ({ 5: 'professional', 7: 'assistive', 2: 'wide', 1: 'offset', 3: 'mobile', 6: 'wide' })[project.id]
  return <article className={`project-story project-story--${variant}`} id={`projeto-${project.id}`}>
    <Reveal className="project-story-heading"><p className="eyebrow"><span>0{index + 1} /</span> {c.projectMeta[project.id][0]}</p><h2>{project.title}</h2><p className="project-summary">{story.overview}</p></Reveal>
    {project.id !== 5 && project.id !== 7 && <Reveal className="project-visual"><ProjectImage project={project} /></Reveal>}
    {project.id === 5 && <Reveal className="product-context"><p className="eyebrow accent-label">Direito Ágil / {c.productContext}</p><h3>{c.productAudience}</h3><ul>{c.productModules.map(module => <li key={module}>{module}</li>)}</ul></Reveal>}
    {project.id === 7 && <Reveal className="assistive-process"><p className="eyebrow accent-label">{c.assistiveLabel}</p><h3>{c.assistiveIntro}</h3><ol>{c.assistiveSteps.map(step => <li key={step}>{step}</li>)}</ol></Reveal>}
    <div className="project-story-content">
      <Reveal className="project-contribution"><div><h3 className="eyebrow">{c.challenge}</h3><p>{story.challenge}</p></div><div><h3 className="eyebrow">{c.participation}</h3><p>{c.projectMeta[project.id][1]}</p></div></Reveal>
      <div className="project-actions">
        {repository && <TextLink href={repository} target="_blank" rel="noopener noreferrer">{c.repository}</TextLink>}
        {(project.id === 5 || project.id === 7) && <TextLink to={`/experiencias#experiencia-${project.id === 5 ? 1 : 2}`}>{c.relatedExperience}</TextLink>}
      </div>
      <details className="editorial-details project-full-details"><summary>{c.projectRead}<span aria-hidden="true">+</span></summary><div>
        <dl className="project-narrative-list"><div><dt>{c.decisions}</dt><dd><ul>{story.decisions.map(decision => <li key={decision}>{decision}</li>)}</ul></dd></div><div><dt>{c.practice}</dt><dd>{story.practice}</dd></div></dl>
        <h3 className="eyebrow">{c.context}</h3><p>{project.description}</p><h3 className="eyebrow">{c.contributions}</h3><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <h3 className="eyebrow">{c.tech}</h3><ul className="tech-list">{project.techs.map(tech => <li key={tech}>{tech}</li>)}</ul>
        {project.id === 5 && <details className="editorial-details supporting-material"><summary>{c.supportingMaterial}<span aria-hidden="true">+</span></summary><div><ProjectImage project={project} /><p className="image-caption">{c.imageNote}</p></div></details>}
      </div></details>
    </div>
  </article>
}
