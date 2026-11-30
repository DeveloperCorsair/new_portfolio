import { useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import type { TechId } from './data/portfolio'

export default function App() {
  // Tecnologia escolhida no mapa; filtra a lista de projetos.
  const [selected, setSelected] = useState<TechId | null>(null)

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="top">
        <Header />
        <Hero selected={selected} onSelect={setSelected} />
      </div>
      <main id="conteudo">
        <Projects selected={selected} onSelect={setSelected} />
        <About />
      </main>
      <Contact />
    </>
  )
}
