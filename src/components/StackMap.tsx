import { projects, techs, type TechId } from '../data/portfolio'

const layers: { name: string; nodes: TechId[] }[] = [
  { name: 'Interface', nodes: ['react', 'typescript', 'python'] },
  { name: 'Serviços', nodes: ['spring', 'node'] },
  { name: 'Dados e mensagens', nodes: ['postgres', 'rabbitmq'] },
]

interface Props {
  selected: TechId | null
  onSelect: (tech: TechId | null) => void
}

export function StackMap({ selected, onSelect }: Props) {
  const matches = selected
    ? projects.filter((p) => p.stack.includes(selected))
    : []
  // Tecnologias que aparecem nos mesmos projetos da escolhida.
  const related = new Set(matches.flatMap((p) => p.stack))

  function node(id: TechId) {
    const state = !selected
      ? ''
      : id === selected
        ? 'is-selected'
        : related.has(id)
          ? 'is-related'
          : 'is-dimmed'

    return (
      <button
        key={id}
        type="button"
        className={`node ${state}`}
        aria-pressed={id === selected}
        onClick={() => onSelect(id === selected ? null : id)}
      >
        {techs[id]}
      </button>
    )
  }

  const count =
    matches.length === 1 ? '1 projeto usa' : `${matches.length} projetos usam`

  return (
    <div className="map">
      <div className="map-grid" role="group" aria-label="Filtrar projetos por tecnologia">
        {layers.map((layer) => (
          <div className="layer" key={layer.name}>
            <h2>{layer.name}</h2>
            <div className="layer-nodes">{layer.nodes.map(node)}</div>
          </div>
        ))}
        <div className="map-infra">
          <span>Ambiente em contêineres</span>
          {node('docker')}
        </div>
      </div>
      <p className="map-status" aria-live="polite">
        {selected ? (
          <>
            {count} {techs[selected]}. <a href="#projetos">Ver na lista</a>
          </>
        ) : (
          'Escolha uma tecnologia para ver em quais projetos ela aparece.'
        )}
      </p>
    </div>
  )
}
