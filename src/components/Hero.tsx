import { profile, type TechId } from '../data/portfolio'
import { StackMap } from './StackMap'

interface Props {
  selected: TechId | null
  onSelect: (tech: TechId | null) => void
}

export function Hero({ selected, onSelect }: Props) {
  return (
    <section className="hero wrap">
      <div className="hero-text">
        <h1>{profile.headline}</h1>
        <div>
          <p>{profile.intro}</p>
          <div className="actions">
            <a className="button button-primary" href="#projetos">
              Ver projetos
            </a>
            <a className="button button-ghost" href="#contato">
              Entrar em contato
            </a>
          </div>
        </div>
      </div>
      <StackMap selected={selected} onSelect={onSelect} />
    </section>
  )
}
