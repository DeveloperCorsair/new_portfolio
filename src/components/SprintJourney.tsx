import { useId, useState, type KeyboardEvent } from 'react'
import type { Journey } from '../data/portfolio'

export function SprintJourney({ journey }: { journey: Journey }) {
  const id = useId()
  const [active, setActive] = useState(0)
  const total = journey.sprints.length

  // Setas do teclado trocam de aba.
  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + total) % total
    setActive(next)
    event.currentTarget.querySelectorAll('button')[next]?.focus()
  }

  return (
    <div className="journey">
      <h4>Minha atuação e evolução</h4>
      <p className="journey-role">{journey.role}</p>

      <div className="tabs" role="tablist" aria-label="Sprints" onKeyDown={handleKey}>
        {journey.sprints.map((sprint, i) => (
          <button
            key={sprint.name}
            id={`${id}tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {sprint.name}
          </button>
        ))}
      </div>

      {/* Os painéis ficam empilhados para a altura não mudar ao trocar de aba. */}
      <div className="panels">
        {journey.sprints.map((sprint, i) => (
          <div
            key={sprint.name}
            id={`${id}panel-${i}`}
            className="panel"
            role="tabpanel"
            aria-labelledby={`${id}tab-${i}`}
            inert={i !== active}
          >
            <div>
              <h5>{sprint.focus}</h5>
              <ul className="sprint-actions">
                {sprint.actions.map((action) => (
                  <li key={action}>{action}</li>
                ))}
              </ul>
            </div>
            <div className="growth">
              <h6>Soft skills em destaque</h6>
              <ul className="skills">
                {sprint.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <p>{sprint.growth}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
