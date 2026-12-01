// Todo o conteúdo do site fica neste arquivo.
// Para mudar textos, links ou projetos, edite só aqui.

export const profile = {
  name: 'Henrique Moreira Martins',
  headline: 'Construo aplicações web, da tela ao banco de dados.',
  intro:
    'Desenvolvimento full stack com React e TypeScript na interface, Java e Node.js nos serviços, PostgreSQL nos dados e Docker para rodar tudo junto.',
  email: 'henriquemartins7t@gmail.com',
  github: 'https://github.com/DevoperCorsair',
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

export interface SoftSkill {
  name: string
  /** Em que situação a habilidade foi usada no projeto. */
  usage: string
  /** Como era no começo. */
  before: string
  /** O que mudou ao longo do projeto. */
  after: string
}

export interface Journey {
  role: string
  skills: SoftSkill[]
}

export interface Project {
  id: string
  title: string
  context: string
  summary: string
  details: string[]
  stack: TechId[]
  /** Atuação e soft skills no projeto (opcional). */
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
    context: 'Projeto acadêmico em equipe',
    summary:
      'Sistema que importa manifestos de viagem em planilha e os transforma em indicadores sobre o uso e a rentabilidade dos motoristas.',
    details: [
      'Arquitetura em microsserviços, com um schema de banco para cada serviço.',
      'Acordos de equipe para branches, commits e revisão obrigatória de pull requests.',
    ],
    stack: ['react', 'typescript', 'spring', 'postgres', 'docker'],
    journey: {
      role: 'Atuei na organização do backlog, na montagem das tarefas no Jira e na estruturação da arquitetura.',
      skills: [
        {
          name: 'Comunicação escrita',
          usage:
            'Escrevi o documento de ajustes do projeto, com as mudanças de processo e de documentação, e montei tarefas no Jira para orientar quem fosse desenvolver.',
          before:
            'Uma tarefa ampla, como conectar o dashboard inteiro ao back-end, juntava muita coisa em um único texto e precisou ser quebrada.',
          after:
            'Passei a separar as tarefas por front-end e back-end, com contexto, objetivo e critérios de aceite, buscando descrever o funcionamento passo a passo e sem texto genérico.',
        },
        {
          name: 'Organização e planejamento',
          usage:
            'Organizei o backlog em histórias de usuário e tarefas, considerando prioridades e dependências entre elas.',
          before:
            'A primeira entrega ficou abaixo do esperado, com histórias de usuário que não foram concluídas.',
          after:
            'Passei a buscar o planejamento fechado com antecedência e a cobrir lacunas com tarefas específicas, como cadastro de usuários, configurações e histórico de importações.',
        },
        {
          name: 'Senso crítico',
          usage:
            'Revisei o projeto para identificar o que estava errado, faltando ou não atendido.',
          before:
            'Os problemas ficaram evidentes depois da primeira entrega, quando já tinham afetado o resultado.',
          after:
            'Transformei a revisão em mudanças concretas, como padrões de branch e commit e revisão obrigatória de pull requests, e passei a questionar a qualidade das próprias tarefas.',
        },
        {
          name: 'Lidar com incertezas',
          usage:
            'Várias regras do sistema dependiam de respostas que demoravam a chegar, o que travava o desenvolvimento.',
          before:
            'Sem definição sobre regras e cálculos, era difícil saber como descrever o que precisava ser feito.',
          after:
            'Passei a avançar com as informações disponíveis, deixando as dúvidas registradas e revisando as tarefas quando as definições chegavam.',
        },
        {
          name: 'Tomada de decisão',
          usage:
            'Participei de escolhas sobre o escopo e a arquitetura, como o que manter no planejamento e como dividir os serviços.',
          before:
            'Havia dúvidas em aberto sobre a divisão dos serviços e sobre histórias que se sobrepunham.',
          after:
            'Passei a decidir considerando o escopo e os dados disponíveis: mantive separadas histórias com objetivos diferentes e retirei do planejamento uma que não tinha dados do cliente.',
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
