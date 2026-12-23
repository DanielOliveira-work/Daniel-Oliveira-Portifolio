export type Case = {
  id: string;
  titulo: string;
  desafio: string;
  papel: string;
  entrega: string;
  resultado: string;
  arte: 'quadro' | 'migracao' | 'funil';
  /** Mude para false para tirar o case do site. */
  publicado: boolean;
};

export type Foto = { src: string; alt: string; largura: number; altura: number; espelhada?: boolean };

export const descricao =
  'Coordeno seu projeto de tecnologia do diagnóstico à entrega e acompanho até ele fazer parte da rotina.';

const WHATSAPP = '5511965746815';
const MENSAGEM = 'Olá! Gostaria de falar sobre um projeto.';

export function linkWhatsApp(): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM)}`;
}

export const links = {
  linkedin: 'https://www.linkedin.com/in/danieloliveirawork/',
  github: 'https://github.com/DanielOliveira-work',
  fotografia: 'https://www.instagram.com/refex.street/',
};

export const servicos = {
  principal: {
    titulo: 'Organizar sua operação e implantar a ferramenta certa',
    texto:
      'Entendo como sua equipe trabalha, monto o ambiente em Notion ou monday, migro os dados e treino quem vai usar.',
  },
  apoio: [
    { titulo: 'Sites e sistemas web', texto: 'Do layout à publicação, para vender, apresentar ou controlar algo.' },
    {
      titulo: 'Automações e agentes de IA',
      texto: 'Rotinas repetitivas, integrações entre ferramentas e atendimento por voz.',
    },
  ],
};

export const cases: Case[] = [
  {
    id: 'portfolio',
    titulo: 'Um só lugar para o portfólio inteiro',
    desafio: 'Reunir iniciativas, entregas e aprovações em um ambiente comum.',
    papel: 'Gerente de projeto, na coordenação entre o cliente e a equipe de implantação.',
    entrega: 'Diagnóstico e piloto em Notion, com base central e fluxo de revisão.',
    resultado: 'Piloto validado e pronto para o primeiro projeto real.',
    arte: 'quadro',
    publicado: true,
  },
  {
    id: 'banco-de-dados',
    titulo: 'Banco de dados novo, plataforma no ar',
    desafio: 'Migrar o banco de uma plataforma financeira com vários serviços dependentes entre si.',
    papel: 'Scrum Master e gerente de projeto.',
    entrega: 'Migração de Supabase para Neon, com prioridades, homologação e decisões registradas.',
    resultado: 'Produção e estabilização.',
    arte: 'migracao',
    publicado: true,
  },
  {
    id: 'crm',
    titulo: 'Do Pipedrive para o monday CRM',
    desafio: 'Trocar de CRM e estruturar o acompanhamento comercial.',
    papel: 'Responsável pelo projeto, com apoio de especialistas na implantação.',
    entrega: 'Pipeline, migração da base, automações, dashboards e treinamento.',
    resultado: 'CRM entregue, com acompanhamento da equipe após a implantação.',
    arte: 'funil',
    publicado: true,
  },
];

export function casesPublicados(lista: Case[] = cases): Case[] {
  return lista.filter((c) => c.publicado);
}

export const notaCases = 'Projetos conduzidos como gestor em uma consultoria de tecnologia.';

export const passos = [
  {
    verbo: 'Entender',
    texto: 'Conheço o processo com você e definimos o que precisa ser entregue e como vamos validar.',
  },
  {
    verbo: 'Coordenar',
    texto:
      'Organizo prioridades, deixo as dependências claras e registro as decisões. Você sempre sabe em que pé está.',
  },
  { verbo: 'Acompanhar', texto: 'Testo com quem vai usar, preparo a equipe e fico por perto depois da entrega.' },
];

export const projetos: { nome: string; texto: string; url: string; foto: Foto }[] = [
  {
    nome: 'Brechó Jujuzinha',
    texto: 'Loja virtual com catálogo, em React e Tailwind CSS. Abrir o site',
    url: 'https://brecho-jujuzinha.vercel.app/',
    foto: { src: '/img/brecho-exemplo.webp', alt: 'Catálogo do Brechó Jujuzinha com peças de exemplo', largura: 1800, altura: 1240 },
  },
  {
    nome: 'Nexo',
    texto: 'Saldo, receitas e despesas em um painel. Abrir a demo',
    url: 'https://nexo-gestao-financeira.vercel.app/',
    foto: { src: '/img/nexo-exemplo.webp', alt: 'Painel do Nexo no celular com valores de exemplo', largura: 910, altura: 2048 },
  },
];

export const notaProjetos = 'Tela ilustrativa, dados de exemplo';

export const agenteDeVoz = {
  titulo: 'Agente de voz para agendamento',
  texto:
    'Prova de conceito que ligava para contatos, consultava horários, criava agendamentos no Google Calendar e registrava cada conversa. Desenvolvi e coordenei a entrega, feita com ElevenLabs.',
};

export const sobre = [
  'Sou gestor de projetos e também desenvolvo. Isso me ajuda a discutir integrações, estimar riscos e tomar decisões com o time técnico, e a explicar tudo para você sem complicar.',
  'Moro em São Paulo e, fora do trabalho, fotografo a cidade.',
];

export const trajetoria = [
  { periodo: '2025 a hoje', texto: 'Gestor de projetos em consultoria de tecnologia' },
  { periodo: '2025 a 2027', texto: 'Análise e Desenvolvimento de Sistemas, Anhanguera (em curso)' },
];

/** Cada coluna do mural anda em uma velocidade diferente na rolagem. */
export const fotosRua: { velocidade: number; fotos: Foto[] }[] = [
  {
    velocidade: -20,
    fotos: [
      {
        src: '/img/rua-coracao.webp',
        alt: 'Escultura de um coração vermelho iluminado na frente de um prédio antigo, à noite',
        largura: 1440,
        altura: 1800,
      },
      { src: '/img/rua-cartazes.webp', alt: 'Cartazes roxos colados em um muro', largura: 1440, altura: 1440 },
    ],
  },
  {
    velocidade: 110,
    fotos: [
      {
        src: '/img/rua-gargula.webp',
        alt: 'Gárgula sobre uma fachada com luz vermelha',
        largura: 1440,
        altura: 1800,
      },
      {
        src: '/img/rua-lua.webp',
        alt: 'Lua fina ao lado de um monumento no fim da tarde',
        largura: 1440,
        altura: 1440,
      },
    ],
  },
  {
    velocidade: 40,
    fotos: [
      { src: '/img/rua-neon.webp', alt: 'Bar com letreiro vermelho à noite', largura: 1440, altura: 1259 },
      { src: '/img/rua-predio.webp', alt: 'Prédio curvo com janelas acesas', largura: 1440, altura: 960 },
    ],
  },
];

export const fotosSummit: Foto[] = [
  { src: '/img/daniel-960.webp', alt: 'Daniel com o painel do Web Summit ao fundo', largura: 960, altura: 1280 },
  {
    src: '/img/notion-1600.webp',
    alt: 'Daniel ao lado de uma tela com o Notion',
    largura: 1600,
    altura: 1200,
    espelhada: true,
  },
  { src: '/img/painel-960.webp', alt: 'Painel iluminado do Web Summit', largura: 739, altura: 1600 },
];

export const certificacoes = [
  {
    emissor: 'Notion',
    itens: [
      { nome: 'Services Specialist', data: 'Abril de 2026' },
      { nome: 'Certified Admin', data: 'Novembro de 2025' },
    ],
  },
  {
    emissor: 'monday.com',
    itens: [
      { nome: 'Professional Services Roles', data: 'Março de 2026' },
      { nome: 'Automation Specialist', data: 'Janeiro de 2026' },
      { nome: 'Admin Associate', data: 'Dezembro de 2025' },
    ],
  },
  {
    emissor: 'Google Cloud',
    itens: [
      { nome: 'Gemini Agent Development', data: 'Dezembro de 2026' },
      { nome: 'Gemini Deployment', data: 'Dezembro de 2026' },
      { nome: 'Associate Google Workspace Administrator', data: 'Dezembro de 2026' },
      { nome: 'Generative AI Leader', data: 'Outubro de 2026' },
    ],
  },
];
