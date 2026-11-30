// Todo o conteúdo do site fica neste arquivo.

export const profile = {
  name: 'Henrique Moreira Martins',
  headline: 'Construo aplicações web, da tela ao banco de dados.',
  intro:
    'Desenvolvimento full stack com React e TypeScript na interface, Java e Node.js nos serviços, PostgreSQL nos dados e Docker para rodar tudo junto.',
  email: 'henriquemartins7t@gmail.com',
  github: 'https://github.com/DeveloperCorsair',
  linkedin: 'https://www.linkedin.com/in/henriquemm',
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

export interface Sprint {
  name: string
  focus: string
  actions: string[]
  skills: string[]
  growth: string
}

export interface Journey {
  role: string
  sprints: Sprint[]
}

export interface Project {
  id: string
  title: string
  context: string
  summary: string
  details: string[]
  stack: TechId[]
  /** Atuação e evolução por sprint. */
  journey?: Journey
  /** Preencha com a URL para o botão de código aparecer. */
  repo?: string
  /** Preencha com a URL para o botão de demonstração aparecer. */
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'motoristas',
    title: 'Gestão de motoristas e viagens',
    context: 'API (Apredizagem por Projetos Integradores). Projeto acadêmico em equipe',
    summary:
      'Sistema que importa manifestos de viagem em planilha e os transforma em indicadores sobre o uso e a rentabilidade dos motoristas.',
    details: [
      'Arquitetura em microsserviços, com um schema de banco para cada serviço.',
      'Acordos de equipe para branches, commits e revisão obrigatória de pull requests.',
    ],
    stack: ['react', 'typescript', 'spring', 'postgres', 'docker'],
    journey: {
      role: 'Atuei na organização do backlog, na montagem das tarefas no Jira e na estruturação da arquitetura.',
      sprints: [
        {
          name: 'Sprint 1',
          focus: 'O que aconteceu nessa sprint',
          actions: [
            'Iniciei como parte do time de desenvolvimento, interagindo com o Scrum Master e os outros Devs para estimarmos com precisão cada task que seria feita na sprint.',
            'Sempre promovendo uma maior interação entre todos os papéis do Scrum, que estavam bem dispersos nessa sprint.',
            'Para que assim todos podessem ter uma maior noção das dificuldades e atual situação de cada um.',
            'A primeira entrega ficou abaixo do esperado, com histórias de usuário sem concluir.',
            'Parti para uma revisão do projeto inteiro, levantando o que estava errado, faltando ou não atendido.',
          ],
          skills: ['Autocrítica', 'Visão do todo', 'Comunicação'],
          growth: 'Passei a tratar os problemas de processo como algo um ponto de partida para mudar a forma de trabalhar. Passando a ter mais interação com cada atividade sendo feita por todos os membros da equipe, auxiliando todos visando não cometemos os mesmos erros de processo que acabaram afetando a entrega da sprint.',
        },
        {
          name: 'Sprint 2',
          focus: 'Organizar o trabalho do time',
          actions: [
            'Escrevi o documento de ajustes, com as mudanças de processo e documentação.',
            'Detalhei tarefas no Jira com contexto, objetivo e critérios de aceite.',
            'Com dúvidas ainda sem resposta, segui com as informações disponíveis e deixei as pendências registradas.',
          ],
          skills: ['Comunicação escrita', 'Organização', 'Lidar com incertezas'],
          growth: 'Saí do diagnóstico para a ação, transformando os problemas em combinados e tarefas claras.',
        },
        {
          name: 'Sprint 3',
          focus: 'Antecipar lacunas e refinar',
          actions: [
            'Busquei fechar o planejamento logo no início, evitando histórias novas no meio da sprint.',
            'Retirei do planejamento uma história que não tinha dados do cliente para ser feita.',
            'Cobri lacunas com tarefas avulsas e cobrei descrições passo a passo, sem texto genérico.',
          ],
          skills: ['Planejamento', 'Tomada de decisão', 'Atenção aos detalhes'],
          growth: 'Passei a prever o que faltaria e a decidir o que entrava ou saía do escopo.',
        },
      ],
    },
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
