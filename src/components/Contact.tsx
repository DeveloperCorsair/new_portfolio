import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

type CopyState = 'idle' | 'copied' | 'failed'

const year = new Date().getFullYear()

export function Contact() {
  const [copy, setCopy] = useState<CopyState>('idle')

  useEffect(() => {
    if (copy === 'idle') return
    const timer = setTimeout(() => setCopy('idle'), 3000)
    return () => clearTimeout(timer)
  }, [copy])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

  return (
    <footer className="contact" id="contato">
      <div className="wrap contact-inner">
        <h2>Vamos conversar?</h2>
        <a className="email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="actions">
          <button type="button" className="button button-primary" onClick={copyEmail}>
            {copy === 'copied' ? 'E-mail copiado' : 'Copiar e-mail'}
          </button>
          <a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
        <p className="copy-error" role="status">
          {copy === 'failed' && 'Não foi possível copiar. Selecione o endereço acima.'}
        </p>
        <p className="credit">
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  )
}
