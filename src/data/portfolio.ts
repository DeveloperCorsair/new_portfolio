// Todo o conteúdo do site fica neste arquivo.

export const profile = {
  name: 'Seu Nome',
  headline: 'Construo aplicações web, da tela ao banco de dados.',
  intro:
    'Desenvolvimento full stack com React e TypeScript na interface, Java e Node.js nos serviços, PostgreSQL nos dados e Docker para rodar tudo junto.',
  email: 'seuemail@exemplo.com',
  github: 'https://github.com/seu-usuario',
  linkedin: 'https://www.linkedin.com/in/seu-usuario',
}

export const techs = {
  react: 'React',
  typescript: 'TypeScript',
  python: 'Python',
  spring: 'Java e Spring',
  node: 'Node.js',
  postgres: 'PostgreSQL',
  rabbitmq: 'RabbitMQ',
  docker: 'Docker',
} as const

export type TechId = keyof typeof techs

export interface Project {
  id: string
  title: string
  context: string
  summary: string
  details: string[]
  stack: TechId[]
  /** Preencha com a URL para o botão de código aparecer. */
  repo?: string
  /** Preencha com a URL para o botão de demonstração aparecer. */
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'motoristas',
    title: 'Gestão de motoristas e viagens',
    context: 'Projeto acadêmico em equipe',
    summary:
      'Sistema que importa manifestos de viagem em planilha e os transforma em indicadores sobre o uso e a rentabilidade dos motoristas.',
    details: [
      'Atuação na organização do backlog, na escrita das tarefas no Jira e na estruturação da arquitetura.',
      'Arquitetura em microsserviços, com um schema de banco para cada serviço.',
      'Acordos de equipe para branches, commits e revisão obrigatória de pull requests.',
    ],
    stack: ['react', 'typescript', 'spring', 'postgres', 'docker'],
  },
  {
    id: 'cinebridge',
    title: 'CineBridge em contêineres',
    context: 'Atividade acadêmica',
    summary:
      'Containerização de uma plataforma de microsserviços com Docker Compose, para subir o ambiente inteiro em Windows ou Ubuntu.',
    details: [
      'Serviços separados para API, profissionais, projetos e notificações.',
      'Mensageria com RabbitMQ.',
      'Um PostgreSQL por serviço, todos na mesma rede interna do Compose.',
    ],
    stack: ['node', 'typescript', 'rabbitmq', 'postgres', 'docker'],
  },
  {
    id: 'autobots',
    title: 'Autenticação e autorização com JWT',
    context: 'Atividade acadêmica',
    summary:
      'Camada de segurança para um microsserviço Spring, desenvolvida a partir de um repositório-base da disciplina.',
    details: [
      'Acesso por token JWT.',
      'Quatro perfis: administrador, gerente, vendedor e cliente.',
      'Permissões de cadastro, consulta, edição e exclusão definidas por perfil.',
    ],
    stack: ['spring'],
  },
  {
    id: 'matrizes',
    title: 'Calculadora de matrizes',
    context: 'Atividade acadêmica',
    summary:
      'Programa de terminal para operações com matrizes e resolução de sistemas lineares.',
    details: [
      'Soma, multiplicação e transposição.',
      'Classificação de sistemas em possível determinado, possível indeterminado ou impossível.',
      'Coeficientes e operações escolhidos pelo teclado, por menu.',
    ],
    stack: ['python'],
  },
]

export const about = {
  title: 'Além do código',
  text: 'Um sistema funciona melhor quando a equipe sabe o que construir e em que ordem. Por isso também cuido do planejamento que vem antes da primeira linha.',
  practices: [
    {
      name: 'Planejamento',
      description:
        'Histórias de usuário, critérios de aceite e tarefas detalhadas no Jira.',
    },
    {
      name: 'Arquitetura',
      description:
        'Divisão de responsabilidades entre serviços e organização dos dados de cada um.',
    },
    {
      name: 'Trabalho em equipe',
      description:
        'Padrões de branch, commit e revisão para o código chegar organizado à entrega.',
    },
  ],
}
