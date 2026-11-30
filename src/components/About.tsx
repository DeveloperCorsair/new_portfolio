import { about } from '../data/portfolio'

export function About() {
  return (
    <section className="section wrap about" id="sobre">
      <h2>{about.title}</h2>
      <p className="lead">{about.text}</p>
      <dl>
        {about.practices.map((item) => (
          <div key={item.name}>
            <dt>{item.name}</dt>
            <dd>{item.description}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
