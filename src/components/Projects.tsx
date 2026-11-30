import { projects, techs, type Project } from '../data/portfolio'
import { SprintJourney } from './SprintJourney'

export function Projects() {
  // Projetos com "journey" aparecem em destaque; os demais, em grade.
  const featured = projects.filter((p) => p.journey)
  const others = projects.filter((p) => !p.journey)

  return (
    <section className="section wrap" id="projetos">
      <h2>Projetos</h2>

      {featured.map((project) => (
        <article className="featured" key={project.id}>
          <div className="featured-intro">
            <div>
              <h3>{project.title}</h3>
              <p className="context">{project.context}</p>
            </div>
            <div>
              <p className="summary">{project.summary}</p>
              <ProjectExtras project={project} />
            </div>
          </div>
          {project.journey && <SprintJourney journey={project.journey} />}
        </article>
      ))}

      <ul className="grid">
        {others.map((project) => (
          <li className="card" key={project.id}>
            <h3>{project.title}</h3>
            <p className="context">{project.context}</p>
            <p className="summary">{project.summary}</p>
            <ProjectExtras project={project} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function ProjectExtras({ project }: { project: Project }) {
  return (
    <>
      <ul className="tags" aria-label="Tecnologias">
        {project.stack.map((tech) => (
          <li key={tech}>{techs[tech]}</li>
        ))}
      </ul>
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
    </>
  )
}
