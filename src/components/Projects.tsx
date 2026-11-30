import { projects, techs, type TechId } from '../data/portfolio'

interface Props {
  selected: TechId | null
  onSelect: (tech: TechId | null) => void
}

export function Projects({ selected, onSelect }: Props) {
  const visible = selected
    ? projects.filter((p) => p.stack.includes(selected))
    : projects

  return (
    <section className="section wrap" id="projetos">
      <div className="section-head">
        <h2>{selected ? `Projetos com ${techs[selected]}` : 'Projetos'}</h2>
        {selected && (
          <button type="button" className="clear" onClick={() => onSelect(null)}>
            Mostrar todos
          </button>
        )}
      </div>

      <ul className="projects">
        {visible.map((project) => (
          <li className="project" key={project.id}>
            <div>
              <h3>{project.title}</h3>
              <p className="context">{project.context}</p>
              <ul className="tags" aria-label="Tecnologias">
                {project.stack.map((tech) => (
                  <li key={tech} className={tech === selected ? 'is-selected' : ''}>
                    {techs[tech]}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="summary">{project.summary}</p>
              <details>
                <summary>Detalhes do projeto</summary>
                <ul>
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </details>
              {(project.repo || project.demo) && (
                <div className="project-links">
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer">
                      Ver código
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      Abrir demonstração
                    </a>
                  )}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
