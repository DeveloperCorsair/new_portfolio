import { profile } from '../data/portfolio'

export function Header() {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <a className="brand" href="#">
          {profile.name}
        </a>
        <nav aria-label="Principal">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  )
}
