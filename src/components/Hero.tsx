import { profile, techs } from '../data/portfolio'

export function Hero() {
  return (
    <section className="hero wrap">
      <h1>{profile.headline}</h1>
      <p>{profile.intro}</p>
      <div className="actions">
        <a className="button button-primary" href="#projetos">
          Ver projetos
        </a>
        <a className="button button-secondary" href="#contato">
          Entrar em contato
        </a>
      </div>
      <ul className="stack" aria-label="Tecnologias">
        {Object.values(techs).map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </section>
  )
}
