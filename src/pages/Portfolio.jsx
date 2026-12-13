import { PageHeader } from '../components/Editorial'
import Project from '../components/Project'
import { useContent } from '../content/useContent'
import { Link } from 'react-router-dom'

export default function Portfolio() {
  const { c, projects } = useContent()
  const ordered = [5, 7, 2, 1, 3].map(id => projects.find(project => project.id === id))
  return <>
    <PageHeader number="01" label={c.nav[1]} title={c.portfolioTitle} description={c.portfolioIntro} />
    <section className="portfolio-work container" aria-label={c.nav[1]}>
      <nav className="project-directory" aria-label={c.projectIndex}>{ordered.map((project, index) => <Link key={project.id} to={`#projeto-${project.id}`}><span aria-hidden="true">0{index + 1}</span>{project.title}</Link>)}</nav>
      {ordered.map((project, index) => <Project key={project.id} project={project} index={index} />)}
    </section>
  </>
}
