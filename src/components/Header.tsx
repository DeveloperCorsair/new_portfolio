import { profile } from '../data/portfolio'

export function Header() {
  return (
    <header className="header wrap">
      <a className="brand" href="#">
        {profile.name}
      </a>
      <nav aria-label="Principal">
        <a href="#projetos">Projetos</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  )
}
