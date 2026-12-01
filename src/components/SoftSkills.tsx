import type { Journey } from '../data/portfolio'

export function SoftSkills({ journey }: { journey: Journey }) {
  return (
    <div className="journey">
      <h4>Minha atuação e soft skills</h4>
      <p className="journey-role">{journey.role}</p>

      <ul className="soft-skills">
        {journey.skills.map((skill) => (
          <li key={skill.name}>
            <div>
              <h5>{skill.name}</h5>
              <p>{skill.usage}</p>
            </div>
            <dl>
              <div>
                <dt>No começo</dt>
                <dd>{skill.before}</dd>
              </div>
              <div className="after">
                <dt>Como evoluí</dt>
                <dd>{skill.after}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  )
}
