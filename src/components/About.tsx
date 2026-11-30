import { about } from '../data/portfolio'

export function About() {
  return (
    <section className="about" id="sobre">
      <div className="section wrap about-grid">
        <div>
          <h2>{about.title}</h2>
          <p>{about.text}</p>
        </div>
        <dl>
          {about.practices.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
