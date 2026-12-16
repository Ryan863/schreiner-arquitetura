export interface NavLink {
  label: string;
  href: string;
}

export interface HeroPillar {
  id: string;
  title: string;
  subtitle: string;
  iconName: "calendar" | "compass" | "video" | "clock";
}

export type ServiceCategory =
  | "todos"
  | "residencial"
  | "interiores"
  | "comercial";

export interface ServiceItem {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, "todos">;
  categoryLabel: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface PortfolioItem {
  id: string;
  plate: string;
  title: string;
  location: string;
  typology: string;
  summary: string;
  specs: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface StudioPillar {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface SocialProfile {
  id: string;
  platform: string;
  handle: string;
  detail: string;
  url: string;
}

const WHATSAPP_NUMBER = "5547991084645";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE_INFO = {
  brandName: "Schreiner Arquitetura",
  shortBrand: "SCHREINER",
  architectName: "Gabriela Schreiner Tiburski Dvojatzki",
  architectRole: "Arquiteta e Urbanista",
  foundingDate: "Dezembro de 2017",
  region: "Mafra - SC e Rio Negro - PR",
  regionShort: "MAFRA • RIO NEGRO",
  phoneDisplay: "(47) 99108-4645",
  whatsappNumber: WHATSAPP_NUMBER,
  defaultWhatsAppUrl:
    "https://wa.me/5547991084645?text=Ol%C3%A1%2C+Gabriela%21+Vim+pelo+site+da+Schreiner+Arquitetura+e+gostaria+de+conversar+sobre+um+projeto.",
  email: "gabriela_schreiner@hotmail.com",
  address:
    "Rua Agropecuarista Alfredo Herbst, 270 — Bairro Vila Nova, Mafra - SC, CEP 89304-310",
  streetShort: "Rua Agropecuarista Alfredo Herbst, 270 — Vila Nova",
  cityStateZip: "Mafra - SC • CEP 89304-310",
  accessibilityNote: "Estacionamento acessível para cadeirantes",
  hoursTitle: "Segunda a sexta-feira, das 08h00 às 19h00",
  hoursClosed: "Fechado aos sábados e domingos",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Agropecuarista+Alfredo+Herbst+270+Vila+Nova+Mafra+SC+89304-310",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Rua+Agropecuarista+Alfredo+Herbst+270+Vila+Nova+Mafra+SC+89304-310",
  followersCombined: "7,1 mil+",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "SERVIÇOS", href: "#servicos" },
  { label: "PORTFÓLIO", href: "#portfolio" },
  { label: "A ARQUITETA", href: "#arquiteta" },
  { label: "MÉTODO", href: "#metodo" },
  { label: "CONTATO", href: "#contato" },
];

export const HERO_PILLARS: HeroPillar[] = [
  {
    id: "tradicao",
    title: "Desde Dezembro de 2017",
    subtitle: "Tradição e autoralidade em Mafra e Rio Negro",
    iconName: "calendar",
  },
  {
    id: "completos",
    title: "Projetos Completos",
    subtitle: "Arquitetura, Interiores, Paisagismo e Obras",
    iconName: "compass",
  },
  {
    id: "atendimento",
    title: "Presencial & Online",
    subtitle: "Atendimento no escritório ou remoto agendado",
    iconName: "video",
  },
  {
    id: "horario",
    title: "Horário Estendido",
    subtitle: "Seg a Sex, 08h às 19h • Estacionamento acessível",
    iconName: "clock",
  },
];

export const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: "todos", label: "Todos os Serviços (05)" },
  { id: "residencial", label: "Arquitetura & Paisagismo" },
  { id: "interiores", label: "Interiores Sob Medida" },
  { id: "comercial", label: "Comercial & Obras" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "projeto-arquitetonico",
    number: "01",
    category: "residencial",
    categoryLabel: "Arquitetura Residencial",
    title: "Projeto Arquitetônico",
    tagline: "Casas térreas, sobrados, casas geminadas e empreendimentos",
    description:
      "Concepção autoral desde o estudo de implantação e insolação até as pranchas executivas completas, respeitando o terreno, a topografia e a identidade de quem vai habitar.",
    highlights: [
      "Casas térreas, sobrados e geminadas em Mafra e Rio Negro",
      "Compatibilização estrutural e volumetria contemporânea",
      "Aprovação legal e detalhamento construtivo rigoroso",
    ],
    image: "/images/proj-residencial.jpg",
    imageAlt:
      "Projeto arquitetônico residencial contemporâneo assinado pela Schreiner Arquitetura",
    whatsappMessage:
      "Olá, Gabriela! Gostaria de conversar sobre um Projeto Arquitetônico.",
  },
  {
    id: "arquitetura-interiores",
    number: "02",
    category: "interiores",
    categoryLabel: "Design de Interiores",
    title: "Arquitetura de Interiores",
    tagline: "Salas integradas, closets planejados e suítes personalizadas",
    description:
      "Planejamento minucioso de marcenaria, paginação, iluminação técnica e materialidade. Criamos ambientes acolhedores que contemplam desde closets sob medida até espaços íntimos de fé e oração.",
    highlights: [
      "Salas integradas, cozinhas autorais e closets iluminados",
      "Suítes personalizadas com espaços íntimos de fé e oração",
      "Ambientes corporativos com ergonomia e sofisticação",
    ],
    image: "/images/proj-interiores.jpg",
    imageAlt:
      "Arquitetura de interiores contemporânea com marcenaria sob medida e iluminação quente",
    whatsappMessage:
      "Olá, Gabriela! Tenho interesse em um projeto de Arquitetura de Interiores.",
  },
  {
    id: "projetos-comerciais",
    number: "03",
    category: "comercial",
    categoryLabel: "Comercial & Corporativo",
    title: "Projetos Comerciais & Corporativos",
    tagline: "Consultórios odontológicos, escritórios e edifícios mistos",
    description:
      "Arquitetura estratégica para negócios e empreendimentos — de consultórios odontológicos e escritórios modernos a edifícios comerciais e residenciais como o Edifício Izabel, em Mafra.",
    highlights: [
      "Consultórios odontológicos com fluxo clínico e normas técnicas",
      "Escritórios contemporâneos que fortalecem a marca",
      "Edifícios residenciais e comerciais de alta valorização",
    ],
    image: "/images/proj-comercial.jpg",
    imageAlt:
      "Recepção contemporânea de consultório e escritório corporativo com madeira ripada e travertino",
    whatsappMessage:
      "Olá, Gabriela! Gostaria de conversar sobre um Projeto Comercial ou Corporativo.",
  },
  {
    id: "paisagismo-urbanismo",
    number: "04",
    category: "residencial",
    categoryLabel: "Áreas Externas & Urbano",
    title: "Paisagismo & Urbanismo",
    tagline: "Integração arquitetônica com jardins e planejamento urbano",
    description:
      "Continuidade entre o interior construído e a paisagem externa. Desenhamos jardins residenciais, pátios de contemplação e soluções urbanísticas adaptadas ao clima do Planalto Norte.",
    highlights: [
      "Jardins residenciais integrados a áreas gourmet e terraços",
      "Seleção botânica adequada ao clima de Mafra e Rio Negro",
      "Iluminação cênica externa e desenho urbano funcional",
    ],
    image: "/images/proj-paisagismo.jpg",
    imageAlt:
      "Paisagismo residencial contemporâneo com caminhos em pedra natural, espelho d'água e vegetação",
    whatsappMessage:
      "Olá, Gabriela! Gostaria de saber mais sobre projetos de Paisagismo e Urbanismo.",
  },
  {
    id: "execucao-obras",
    number: "05",
    category: "comercial",
    categoryLabel: "Gestão Técnica",
    title: "Execução de Obras",
    tagline: "Acompanhamento rigoroso do traço no papel à entrega das chaves",
    description:
      "Gestão técnica próxima em canteiro de obras para assegurar que alinhamentos, revestimentos, marcenaria e acabamentos sigam fielmente as especificações do projeto autoral.",
    highlights: [
      "Visitas técnicas programadas e conferência de etapas",
      "Alinhamento direto com mestres de obra e fornecedores",
      "Controle de fidelidade estética, prazos e acabamentos",
    ],
    image: "/images/proj-execucao.jpg",
    imageAlt:
      "Pranchas técnicas de arquitetura e amostras de pedra natural, carvalho e bronze sobre mesa de estúdio",
    whatsappMessage:
      "Olá, Gabriela! Gostaria de conversar sobre Execução e Acompanhamento de Obras.",
  },
];

export const PORTFOLIO_HIGHLIGHTS: PortfolioItem[] = [
  {
    id: "residencias-autorais",
    plate: "PRANCHA 01",
    title: "Residências Autorais",
    location: "Mafra - SC & Rio Negro - PR",
    typology: "Casas Térreas, Sobrados e Geminadas",
    summary:
      "Volumetrias limpas que equilibram concreto aparente, madeira natural e panos de vidro generosos. Cada residência nasce da leitura solar do lote e da rotina real da família.",
    specs: [
      "Casas térreas com integração total ao pátio",
      "Sobrados contemporâneos de alto padrão",
      "Casas geminadas com identidade individualizada",
    ],
    image: "/images/proj-residencial.jpg",
    imageAlt:
      "Fachada de residência autoral contemporânea com pedra natural e brises de madeira",
    whatsappMessage:
      "Olá, Gabriela! Vi o portfólio de Residências Autorais e gostaria de conversar sobre o meu projeto.",
  },
  {
    id: "interiores-identidade",
    plate: "PRANCHA 02",
    title: "Interiores com Identidade",
    location: "Residencial Sob Medida",
    typology: "Salas, Closets e Suítes Personalizadas",
    summary:
      "Ambientes que traduzem a história dos moradores em cada textura e ponto de luz — de salas integradas e closets planejados a suítes acolhedoras com espaços íntimos de fé e oração.",
    specs: [
      "Marcenaria autoral com iluminação embutida",
      "Suítes personalizadas com cantos de fé e oração",
      "Materiais táteis: linho, carvalho e pedra natural",
    ],
    image: "/images/proj-interiores.jpg",
    imageAlt:
      "Sala de estar integrada com marcenaria em carvalho e iluminação indireta quente",
    whatsappMessage:
      "Olá, Gabriela! Gostaria de desenvolver um projeto de Interiores com Identidade.",
  },
  {
    id: "consultorios-escritorios",
    plate: "PRANCHA 03",
    title: "Consultórios & Escritórios",
    location: "Saúde & Corporativo",
    typology: "Clínicas Odontológicas e Ambientes Executivos",
    summary:
      "Projetos comerciais que elevam a percepção de valor do atendimento desde a recepção. Fluxos otimizados, conforto acústico e iluminação que acolhe pacientes e clientes.",
    specs: [
      "Consultórios odontológicos com ergonomia e biossegurança",
      "Escritórios modernos com identidade corporativa",
      "Recepções em pedra travertino, madeira ripada e bronze",
    ],
    image: "/images/proj-comercial.jpg",
    imageAlt:
      "Recepção de consultório odontológico contemporâneo em pedra travertino e madeira ripada",
    whatsappMessage:
      "Olá, Gabriela! Tenho interesse em um projeto para Consultório ou Escritório.",
  },
  {
    id: "edificio-izabel",
    plate: "PRANCHA 04",
    title: "Edifício Izabel",
    location: "Mafra - SC",
    typology: "Empreendimento Comercial & Residencial",
    summary:
      "Projeto emblemático em Mafra que une fachada contemporânea de linhas horizontais marcantes, térreo comercial ativo e unidades residenciais pensadas para conforto urbano e durabilidade.",
    specs: [
      "Fachada contemporânea em concreto, vidro e madeira",
      "Integração eficiente entre lojas térreas e residências",
      "Valorização arquitetônica no contexto urbano de Mafra",
    ],
    image: "/images/proj-edificio.jpg",
    imageAlt:
      "Fachada contemporânea do Edifício Izabel ao entardecer com iluminação arquitetônica",
    whatsappMessage:
      "Olá, Gabriela! Vi o destaque do Edifício Izabel e gostaria de conversar sobre um empreendimento.",
  },
];

export const ARCHITECT_PILLARS: StudioPillar[] = [
  {
    number: "01",
    title: "Arquitetura Autoral Sob Medida",
    description:
      "Cada traço parte do terreno, do programa de necessidades e do estilo de vida do cliente — sem fórmulas repetidas.",
  },
  {
    number: "02",
    title: "Detalhes que Refletem a Essência",
    description:
      "Da escolha de pedras e madeiras aos espaços íntimos de fé e oração, projetamos ambientes com alma e pertencimento.",
  },
  {
    number: "03",
    title: "Precisão Técnica na Execução",
    description:
      "Pranchas executivas claras e acompanhamento de obra para que o resultado construído honre exatamente o projeto.",
  },
  {
    number: "04",
    title: "Funcionalidade Residencial e Corporativa",
    description:
      "Equilíbrio entre estética atemporal, ergonomia e fluxo inteligente em residências, consultórios e edifícios.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    phase: "IMERSÃO",
    title: "Briefing & Reunião Presencial ou Online",
    description:
      "Conversa aprofundada no escritório em Mafra ou por videochamada agendada para mapear rotina, desejos, terreno, orçamento e prazos.",
    deliverable: "Programa de necessidades & diretrizes iniciais",
  },
  {
    number: "02",
    phase: "CRIAÇÃO",
    title: "Conceito Autoral & Estudo 3D",
    description:
      "Desenvolvimento do partido arquitetônico, implantação, setorização de ambientes e maquete eletrônica realista para validar cada volume e material.",
    deliverable: "Estudo preliminar & perspectivas 3D fotorrealistas",
  },
  {
    number: "03",
    phase: "PRECISÃO",
    title: "Projeto Executivo & Detalhamento",
    description:
      "Elaboração minuciosa de plantas técnicas, cortes, pontos elétricos e luminotécnicos, paginações e detalhamento completo de marcenaria.",
    deliverable: "Caderno executivo pronto para orçamento e obra",
  },
  {
    number: "04",
    phase: "MATERIALIZAÇÃO",
    title: "Acompanhamento & Execução da Obra",
    description:
      "Gestão técnica e visitas em campo para orientar equipes, validar acabamentos e garantir fidelidade total entre projeto e entrega.",
    deliverable: "Obra acompanhada até os ajustes finais",
  },
];

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: "ig-studio",
    platform: "Instagram Oficial",
    handle: "@schreinerarquitetura",
    detail: "2,5 mil+ seguidores",
    url: "https://www.instagram.com/schreinerarquitetura/",
  },
  {
    id: "ig-pro",
    platform: "Instagram Profissional",
    handle: "@gabrielaschreiner",
    detail: "4,6 mil+ seguidores",
    url: "https://www.instagram.com/gabrielaschreiner/",
  },
  {
    id: "threads",
    platform: "Threads",
    handle: "@schreinerarquitetura",
    detail: "Bastidores & inspirações",
    url: "https://www.threads.net/@schreinerarquitetura",
  },
  {
    id: "facebook",
    platform: "Facebook",
    handle: "Schreiner Arquitetura",
    detail: "Portfólio e novidades",
    url: "https://www.facebook.com/search/top/?q=Schreiner%20Arquitetura",
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "Gabriela Schreiner Tiburski",
    detail: "Trajetória profissional",
    url: "https://www.linkedin.com/search/results/all/?keywords=Gabriela%20Schreiner%20Tiburski",
  },
];
