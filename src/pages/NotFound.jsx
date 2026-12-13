import { TextLink } from '../components/Editorial'
import { useContent } from '../content/useContent'

export default function NotFound() {
  const { c } = useContent()
  return <section className="container not-found"><p className="eyebrow">404</p><h1>{c.notFound}</h1><TextLink to="/">{c.backHome}</TextLink></section>
}
