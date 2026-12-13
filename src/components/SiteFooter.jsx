import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { contact, copy, paths } from '../content/site'
import { Arrow, Reveal } from './Editorial'
import { CopyEmailButton } from './effects/Uiverse'
import Brand from './Brand'

export default function SiteFooter() {
  const { language } = useLanguage()
  const c = copy[language]
  return <footer className="site-footer">
    <div className="container">
      <Reveal className="footer-invitation">
        <div><p className="eyebrow accent-label">{c.contact}</p><h2>{c.footerInvitation}</h2><p className="muted">{c.footerIntro}</p></div>
        <Link className="contact-circle" to="/sobre#contato" aria-label={c.contact}><Arrow /></Link>
      </Reveal>
      <div className="footer-links">
        <div className="footer-email-group">
          <a className="email-link" href={`mailto:${contact.email}`}>{contact.email}</a>
          <CopyEmailButton
            email={contact.email}
            label={language === 'en' ? 'Copy' : language === 'es' ? 'Copiar' : 'Copiar'}
            copiedLabel={language === 'en' ? 'Copied!' : language === 'es' ? '¡Copiado!' : 'Copiado!'}
          />
        </div>
        <div className="social-links">
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<Arrow /></a>
          <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub<Arrow /></a>
          <a href={contact.lattes} target="_blank" rel="noopener noreferrer">Lattes<Arrow /></a>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp<Arrow /></a>
          <a href={`/cv/LaisaAlb-${language.toUpperCase()}.pdf`} target="_blank" rel="noopener noreferrer">{c.curriculum}<Arrow /></a>
        </div>
      </div>
      <Link to="/" className="footer-brand" aria-label={`Laísa Albuquerque — ${c.nav[0]}`}><Brand signature /></Link>
      <div className="footer-bottom"><Link to="/">© {new Date().getFullYear()} Laísa Albuquerque</Link><nav aria-label={`${c.navigation} — footer`}>{paths.map((path, i) => <Link to={path} key={path}>{c.nav[i]}</Link>)}</nav><span>{c.footerNote}</span></div>
    </div>
  </footer>
}
