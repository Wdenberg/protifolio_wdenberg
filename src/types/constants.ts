import { Project, Technology, Photo } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: '  Doce Gestão',
    description: 'Um painel administrativo completo para gestão de vendas, catalo de loja, controle de estoque e análise de métricas em tempo real, Atutenticações de Usuarios.',
    longDescription: 'Uma solução robusta para quem tem seu nogocio voltado para bolos e doces',
    features: ['Calculadora de Preços', 'Gestão de Receitas', 'Catálogo de Produtos', 'Lista de Compras', 'Gestão Financeira', 'Fluxo de Caixa', 'Relatórios e Dashboards', 'Status de Entregas'],
    imageUrl: 'https://docegestao.vercel.app/gestaodoce.png',
    technologies: [Technology.React, Technology.TypeScript, Technology.Tailwind, Technology.Node, Technology.Supabase],
    repoUrl: '#',
    liveUrl: 'https://docegestao.vercel.app/'
  },
  {
    id: 2,
    title: 'IEADALPE',
    description: 'Aplicação voltado pra sistema Religioso',
    longDescription: 'Sitema da Igreja Assembleia de Deus Abreu e Lima-PE',
    features: ['Divulgação de Eventos e Agenda', 'Repositório de Documentos e Editais', 'Integração com Mídias Sociais e Transmissões', 'Acesso a Departamentos e Identidade Visual', 'Informações Institucionais e Teológicas'],
    imageUrl: 'https://ieadalpe.vercel.app/ieadalpe.png',
    technologies: [Technology.React, Technology.TypeScript,Technology.Tailwind, Technology.Supabase],
    repoUrl: '#',
    liveUrl: 'https://ieadalpe.vercel.app/'
  },
  {
    id: 3,
    title: 'Api do Sitema Fast Delivery',
    description: 'API escalável para automação de conteúdo via IA Generativa e gestão de ecossistema SaaS.',
    longDescription: 'Infraestrutura backend robusta que integra modelos da OpenAI para automação de marketing. A solução conta com fluxos de pagamento via Stripe, validação rigorosa de dados com Zod e uma arquitetura testada com Vitest, garantindo entregas de alta performance para criadores de conteúdo e agências.',
    features: ['Arquitetura testada com Vitest (TDD)', 'Validação de dados e segurança com Zod/JWT', 'CORS & Body-Parser configurados'],
    imageUrl: 'assets/fastdelivery.png',
    technologies: [Technology.Node, Technology.TypeScript, Technology.Express, Technology.MongoDB, Technology.Zod_Yup],
    repoUrl: 'https://github.com/Wdenberg/BackEnd-FastDelivery',
    liveUrl: '#'
  },
  {
    id: 4,
    title: 'Sistema de Solicitação de Transporte - GETRA',
    description: 'Plataforma de Gestão e Business Intelligence, otimizando solicitações de transporte corporativo com análises avançadas. Uma aplicação web de alta performance desenvolvida com Next.js 15, focada em visualização de dados complexos, gestão de fluxos de trabalho e geração de relatórios automatizados, integrando Firebase para persistência em tempo real.',
    longDescription: 'O NextJS é uma solução completa de interface administrativa projetada para oferecer uma experiência fluida e responsiva. O projeto utiliza o poder do Next.js (App Router) com Turbopack para um desenvolvimento ágil e otimizado.',
    features: ['Visualização de Dados', 'Exportação de Relatórios', 'Autenticação e Backend', 'Formulários Inteligentes', 'Interface Premium', 'Gestão Temporal', 'Performance Otimizada'],
    imageUrl: 'assets/getra.png',
    technologies: [Technology.NextJS, Technology.Firebase, Technology.TypeScript, Technology.Tailwind, Technology.Zod, Technology.React_Hook_Form, Technology.jsPDF],
    repoUrl: 'https://getrasolicitacaodetransporte.vercel.app/',
    liveUrl: '#'
  },
  {
    id: 5,
    title: 'Fast Delivery',
    description: 'Uma aplicação de delivery moderna e otimizada, focada em velocidade de navegação e uma experiência de usuário intuitiva, desenvolvida com Next.js e TypeScript.',
    longDescription: 'O Fats Delivery é uma solução de front-end desenvolvida para o setor de food-service, onde a velocidade e a facilidade de uso são críticas para a conversão de vendas. O projeto foca em uma interface "Mobile-First", garantindo que o usuário possa navegar por categorias, visualizar produtos e montar seu carrinho de forma fluida.',
    features: ['Interface Mobile-First', 'Gestão de Sessão (Cart)', 'Navegação Fluida', 'Performance & SEO', 'SVG Dinâmico', 'Type Safety', 'Design Responsivo', 'Integração com Stripe(Futuro)'],
    imageUrl: 'assets/fastdeliveryfront.jpg',
    technologies: [Technology.React, 'D3.js', 'CoinGecko API'],
    repoUrl: 'https://github.com/Wdenberg/Fast-Delivery',
    liveUrl: '#'
  },
  {
    id: 6,
    title: 'Charter Log Dashboard: Gestão Logística e Business Intelligence',
    description: 'Uma plataforma avançada de monitoramento logístico desenvolvida para o gerenciamento de viagens de fretamento em tempo real. O sistema centraliza indicadores financeiros, rotas complexas e status operacionais em uma interface de alta performance.',
    longDescription: 'Este dashboard foi projetado para transformar dados logísticos brutos em inteligência operacional. Focado na eficiência do setor de transporte, o projeto resolve o desafio de monitorar múltiplas variáveis — como custos previstos vs. realizados e itinerários com múltiplas paradas — em uma única tela intuitiva, A aplicação se destaca pelo uso de Business Intelligence (BI) visual, utilizando gráficos dinâmicos para facilitar a tomada de decisão rápida. A arquitetura foi pensada para ser escalável e segura, utilizando o que há de mais moderno no ecossistema React.',
    features: ['Visualização de Dados Dinâmica', 'Interface de Alta Fidelidade', 'Tratamento de Dados Críticos', 'Performance Ultra-rápida', 'Código Tipado e Sustentável'],
    imageUrl: 'assets/charterlog.png',
    technologies: [Technology.React, 'Lucide React', Technology.TypeScript, 'Recharts, Date-fns', Technology.Tailwind, Technology.Vite, 'Framer Motion'],
    repoUrl: 'https://github.com/Wdenberg/Dashboard-Operacional-GETRA',
    liveUrl: 'https://dasboardfretramentogetra.netlify.app'
  },
  {
    id: 7,
    title: 'Consulta de Fretamento - GETRA',
    description: 'Uma aplicação de alta performance construída com Vite e React 18, focada em uma interface modular e escalável. Utiliza Shadcn/UI para um design system consistente e TanStack Query (React Query) para um gerenciamento eficiente de estados de servidor e cache de dados.',
    longDescription: 'Este projeto representa o estado da arte no desenvolvimento front-end moderno. A arquitetura foi desenhada para suportar interfaces complexas com alto volume de interações, utilizando TypeScript para garantir segurança de tipos em toda a aplicação. O diferencial técnico reside na integração profunda entre React Hook Form e Zod para validação estrita de dados, e no uso de TanStack Query, que otimiza o consumo de APIs, reduzindo chamadas desnecessárias e melhorando drasticamente a experiência do usuário (UX). A interface é totalmente customizável e acessível, construída sobre componentes primitivos do Radix UI e estilizada com Tailwind CSS.',
    features: ['Design System Consistente', 'Gerenciamento Eficiente de Estado', 'Gerenciamento de Dados Assíncronos', 'Performance Otimizada', 'Interface Acessível e Customizável', 'Formulários de Alta Complexidade', 'Visualização Avançada', 'Tematização Dinâmica (Light/Dark mode)', 'Roteamento Avançado'],
    imageUrl: 'assets/consultafretamento.png',
    technologies: [Technology.React, Technology.TypeScript, 'Shadcn/UI', 'TanStack Query', Technology.Vite, Technology.Tailwind, Technology.Zod, Technology.React_Hook_Form],
    repoUrl: 'https://github.com/Wdenberg/charter-consultation-system',
    liveUrl: 'https://consultafretamento.netlify.app'
  }, 

  {
    id: 8,
    title: 'Landing Page Institucional para Fitness',
    description: 'Uma landing page institucional para academias e profissionais de fitness, desenvolvida com React e Tailwind CSS. O projeto foca em uma experiência de usuário otimizada, com design responsivo e animações suaves.',
    longDescription: 'Esta landing page foi criada para atender às necessidades de academias e profissionais de fitness que buscam um site institucional moderno e funcional. A interface foi desenvolvida com foco em performance, acessibilidade e design responsivo, utilizando React para componentização eficiente e Tailwind CSS para estilização rápida e consistente. As animações suaves contribuem para uma experiência visual agradável, enquanto a estrutura modular facilita a manutenção futura.',
    features: ['Arquitetura Baseada em Componentes Bootstrap', 'Design Responsivo', 'Animações Suaves', 'Componentização Modular', 'Performance Otimizada', 'Acessibilidade', 'Calculadora de IMC Integrada'],
    imageUrl: 'assets/gymnast.png',
    technologies: ['HTML5 Semântico', 'CSS3', 'JavaScript', 'Bootstrap'],
    repoUrl: 'https://github.com/Wdenberg/Academia-Top',
    liveUrl: '#'
  }
];

export const PHOTOS: Photo[] = [
  {
    id: 1,
    url: 'assets/Segredos do Mangue.jpg',
    thumbnailUrl: 'assets/Segredos do Mangue.jpg',
    title: 'Segredos do Mangue',
    category: 'Landscape'
  },
  {
    id: 2,
    url: 'assets/Herança do Sal.jpg',
    thumbnailUrl: 'assets/Herança do Sal.jpg',
    title: 'Herança do Sal',
    category: 'Landscape'
  },
  {
    id: 3,
    url: 'assets/Caminho do Despertar.jpg',
    thumbnailUrl: 'assets/Caminho do Despertar.jpg',
    title: 'Caminho do Despertar',
    category: 'Landscape'
  },
  {
    id: 4,
    url: 'assets/O Guardião do Barro.jpg',
    thumbnailUrl: 'assets/O Guardião do Barro.jpg',
    title: 'O Guardião do Barro',
    category: 'Urban'
  },
  {
    id: 5,
    url: 'assets/O Legado de Francisco.jpg',
    thumbnailUrl: 'assets/O Legado de Francisco.jpg',
    title: 'O Legado de Francisco',
    category: 'Urban'
  },
  {
    id: 6,
    url: 'assets/A Luz que Habita.jpg',
    thumbnailUrl: 'assets/A Luz que Habita.jpg',
    title: 'A Luz que Habita',
    category: 'Retrato'
  },
  {
    id: 7,
    url: 'assets/Silhueta de um Amor.jpg',
    thumbnailUrl: 'assets/Silhueta de um Amor.jpg',
    title: 'Silhueta de um Amor',
    category: 'Retrato'
  },
  {
    id: 8,
    url: 'assets/Horizonte Compartilhado.jpg',
    thumbnailUrl: 'assets/Horizonte Compartilhado.jpg',
    title: 'Horizonte Compartilhado',
    category: 'Landscape'
  },
  {
    id: 9,
    url: 'assets/Entre Marés e Memórias.jpg',
    thumbnailUrl: 'assets/Entre Marés e Memórias.jpg',
    title: 'Entre Marés e Memórias',
    category: 'Landscape'
  },
  {
    id: 10,
    url:'assets/Através da Lente.jpg',
    thumbnailUrl: 'assets/Através da Lente.jpg',
    title: 'Através da Lente',
    category: 'Retrato'
  },
  {
    id: 11,
    url: 'assets/Brilho Natural.jpg',
    thumbnailUrl: 'assets/Brilho Natural.jpg',
    title: 'Brilho Natural',
    category: 'Retrato'
  },
  {
    id: 12,
    url: 'assets/O Refúgio do Tempo.jpg',
    thumbnailUrl: 'assets/O Refúgio do Tempo.jpg',
    title: 'O Refúgio do Tempo',
    category: 'Urban'
  }
];

export const links = {
  github: 'https://github.com/Wdenberg',
  linkedin: 'https://www.linkedin.com/in/wdenbergramos/',
  twitter: '',
  instagram: 'https://www.instagram.com/wdenbergramos/',
  facebook: '',
  cv: 'https://drive.google.com/file/d/1hjJvG3KvC4K5_8M6E-EMjID16V34oBk9/view?usp=drive_link'
};