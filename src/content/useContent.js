import { useLanguage } from '../contexts/LanguageContext'
import { projects } from '../service/getDataProjects'
import { copy } from './site'

export function useContent() {
  const { t, language } = useLanguage()
  const leadership = t.experience.items[2]
  const localizedProjects = projects.map((project, index) => ({ ...project, ...t.projects[index] }))
  localizedProjects.push({ id: 7, title: 'Voz do Olhar', summary: leadership.about, description: leadership.about, features: leadership.activities, techs: leadership.technologies })
  return { t, language, c: copy[language], projects: localizedProjects }
}
