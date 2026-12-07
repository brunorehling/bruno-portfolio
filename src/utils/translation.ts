export const translations = {
  pt: {
    meta: {
      title: 'Bruno Rehling · Desenvolvedor full-stack',
    },
    nav: {
      label: 'Seções',
      skip: 'Pular para o conteúdo',
      projetos: 'Projetos',
      sobre: 'Sobre',
      contato: 'Contato',
      idioma: 'Idioma',
    },
    hero: {
      titulo: 'Bruno Rehling, desenvolvedor full-stack.',
      descricao: 'Estudante do 6º semestre de ADS na UniSenac, em Pelotas. Trabalho com TypeScript, React, NestJS e PostgreSQL, do banco de dados à interface.',
      status: 'Disponível para estágio e primeiro emprego',
    },
    projetos: {
      titulo: 'Projetos',
      tecnologias: 'Tecnologias',
      destaque: {
        meta: 'TCC · 2026',
        badge: 'Em desenvolvimento',
        lead: 'Aplicação financeira para Microempreendedores Individuais, que avisa antes de o MEI estourar o limite anual de faturamento.',
        pontos: [
          'Dashboard com DRE simplificado',
          'Transações separadas entre pessoa física e jurídica',
          'Alertas de proximidade do limite de R$ 81 mil',
          'Mobile-first, com migração planejada para React Native/Expo',
        ],
        link: 'Ver código no GitLab',
      },
      preview: {
        alt: 'Dashboard do AlertaMEI mostrando o limite MEI de 2026, entradas, saídas, resultado do mês e próximo DAS.',
        legenda: 'Dashboard do AlertaMEI, em uma conta de teste. Clique para ampliar.',
        abrir: 'Abrir captura do AlertaMEI em tamanho real',
      },
      outros: [
        {
          tipo: 'Machine learning · Acadêmico',
          descricao: 'Rede neural convolucional que classifica óculos pelo formato e material da armação. Recebe uma foto e identifica o estilo automaticamente.',
        },
        {
          tipo: 'Full stack · Acadêmico',
          descricao: 'Plataforma de treinamento colaborativo para profissionais de TI. Usuários criam e entram em projetos práticos em equipe, simulando o dia a dia de um time de desenvolvimento.',
        },
      ],
    },
    sobre: {
      titulo: 'Sobre',
      p1a: 'Sou desenvolvedor full-stack em formação, no ',
      p1destaque: '6º semestre de Análise e Desenvolvimento de Sistemas',
      p1b: ' na UniSenac Pelotas. Gosto de pegar um problema real e levar até um produto que funciona.',
      p2: 'O AlertaMEI nasceu de uma dor concreta: o MEI que só descobre que passou do limite quando já é tarde. Já treinei redes neurais em Python e trabalhei em equipe no COOP. Agora quero fazer isso num time de verdade.',
    },
    stack: {
      titulo: 'Stack',
      camadas: ['Frontend', 'Backend', 'Banco de dados', 'Infra e ferramentas'],
    },
    contato: {
      titulo: 'Tem uma vaga de estágio ou um projeto? Vamos conversar.',
      sub: 'Aberto a estágio, freela ou primeiro emprego como dev. Costumo responder no mesmo dia.',
      email: 'Enviar email',
      copiado: 'Email copiado',
      copiar: 'Copiar email',
    },
    footer: {
      feito: 'Feito com React, TypeScript e Tailwind.',
    },
  },
  en: {
    meta: {
      title: 'Bruno Rehling · Full-stack developer',
    },
    nav: {
      label: 'Sections',
      skip: 'Skip to content',
      projetos: 'Projects',
      sobre: 'About',
      contato: 'Contact',
      idioma: 'Language',
    },
    hero: {
      titulo: 'Bruno Rehling, full-stack developer.',
      descricao: '6th-semester Systems Analysis student at UniSenac in Pelotas, Brazil. I work with TypeScript, React, NestJS and PostgreSQL, from the database to the interface.',
      status: 'Open to internships and a first dev job',
    },
    projetos: {
      titulo: 'Projects',
      tecnologias: 'Technologies',
      destaque: {
        meta: 'Capstone · 2026',
        badge: 'In progress',
        lead: 'Finance app for Brazilian micro-entrepreneurs (MEIs) that warns them before they exceed the annual revenue limit.',
        pontos: [
          'Dashboard with a simplified P&L',
          'Transactions split between personal and business',
          'Alerts when nearing the R$ 81k limit',
          'Mobile-first, with a planned move to React Native/Expo',
        ],
        link: 'View code on GitLab',
      },
      preview: {
        alt: 'AlertaMEI dashboard showing the 2026 MEI revenue limit, monthly income, expenses, net result and next DAS tax payment.',
        legenda: 'AlertaMEI dashboard, on a test account. Click to enlarge.',
        abrir: 'Open full-size AlertaMEI screenshot',
      },
      outros: [
        {
          tipo: 'Machine learning · Academic',
          descricao: 'Convolutional neural network that classifies glasses by frame shape and material. It takes a photo and identifies the frame style automatically.',
        },
        {
          tipo: 'Full stack · Academic',
          descricao: 'Collaborative training platform for IT professionals. Users create and join hands-on team projects that simulate a real development team.',
        },
      ],
    },
    sobre: {
      titulo: 'About',
      p1a: "I'm a full-stack developer in training, in the ",
      p1destaque: '6th semester of Systems Analysis and Development',
      p1b: ' at UniSenac Pelotas. I like taking a real problem all the way to a product that works.',
      p2: "AlertaMEI came from a concrete pain: micro-entrepreneurs who only find out they passed the revenue limit when it's too late. I've trained neural networks in Python and worked as a team on COOP. Now I want to do it on a real team.",
    },
    stack: {
      titulo: 'Stack',
      camadas: ['Frontend', 'Backend', 'Databases', 'Infra & tools'],
    },
    contato: {
      titulo: "Hiring an intern or have a project? Let's talk.",
      sub: 'Open to internships, freelance work or a first developer job. I usually reply the same day.',
      email: 'Send email',
      copiado: 'Email copied',
      copiar: 'Copy email',
    },
    footer: {
      feito: 'Built with React, TypeScript and Tailwind.',
    },
  },
}

export type Lang = 'pt' | 'en'
export type Translations = typeof translations.pt

export const links = {
  email: 'brunorehling91@gmail.com',
  github: 'https://github.com/brunorehling',
  linkedin: 'https://www.linkedin.com/in/bruno-rehling-723061371',
}

export const featuredProject = {
  title: 'AlertaMEI',
  link: 'https://gitlab.com/senac-projetos-de-desenvolvimento/2026-1-bruno-juan/alertamei-frontend',
  tech: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Supabase'],
}

export const otherProjects = [
  {
    title: 'Glasses CNN',
    link: 'https://github.com/brunorehling/API_CNN',
    tech: ['Python', 'PyTorch', 'CNN', 'Node.js'],
  },
  {
    title: 'COOP',
    link: 'https://github.com/brunorehling/COOP',
    tech: ['React', 'TypeScript', 'Tailwind', 'Node.js', 'Orval'],
  },
]

export const stack = [
  ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
  ['Node.js', 'NestJS', 'Express', 'Python', 'Drizzle'],
  ['PostgreSQL', 'MySQL', 'Supabase', 'Neon'],
  ['Git', 'GitHub', 'GitLab', 'AWS'],
]
