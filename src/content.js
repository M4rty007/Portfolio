export const contacts = [
  { label: 'GitHub', detail: '@M4rty007', href: 'https://github.com/M4rty007', icon: 'github' },
  { label: 'LinkedIn', detail: 'João Pedro Gomes Lima', href: 'https://www.linkedin.com/in/jo%C3%A3o-pedro-gomes-lima-2ab635427/', icon: 'linkedin' },
  { label: 'Email', detail: 'sliminholima@gmail.com', href: 'mailto:sliminholima@gmail.com', icon: 'mail' },
]

export const college = {
  university: { en: 'Ceuma University', pt: 'Universidade Ceuma' },
  hub: 'Oxigeni Hub',
  semester: { en: '2nd semester', pt: '2º Período' },
  years: '2026–2029',
}

export const technologies = [
  { name: 'Lua', icon: 'lua', category: { en: 'Scripting', pt: 'Scripts' } },
  { name: 'Python', icon: 'python', category: { en: 'Programming', pt: 'Programação' } },
  { name: 'Linux', icon: 'terminal', category: { en: 'Operating system', pt: 'Sistema operacional' } },
  { name: 'Git', icon: 'git', category: { en: 'Version control', pt: 'Controle de versão' } },
  { name: 'GitHub', icon: 'github', category: { en: 'Code hosting', pt: 'Hospedagem de código' } },
]

export const projects = [
  {
    slug: 'wonda',
    name: 'Wonda',
    type: { en: 'Academic project', pt: 'Projeto acadêmico' },
    summary: {
      en: 'A coastal navigation project designed to help people find their way around São Luís, Maranhão.',
      pt: 'Um projeto de navegação costeira para ajudar pessoas a se orientarem no litoral de São Luís, Maranhão.',
    },
    description: {
      en: 'Wonda explores how people can orient themselves along the coast without relying on specialized marine equipment. The project focuses on the coastline around São Luís, Maranhão, and uses a mobile map interface to show how someone could explore the area.',
      pt: 'O Wonda explora como as pessoas podem se orientar no litoral sem depender de equipamentos náuticos especializados. O projeto se concentra nos arredores de São Luís, Maranhão, e usa uma interface de mapa para celular para mostrar como alguém poderia explorar a região.',
    },
    screenshots: [
      {
        src: '/images/wonda-navigation.webp',
        width: 386,
        height: 950,
        caption: { en: 'Navigation view', pt: 'Tela de navegação' },
      },
      {
        src: '/images/wonda-map.webp',
        width: 402,
        height: 992,
        caption: { en: 'Coastal map', pt: 'Mapa costeiro' },
      },
    ],
  },
]

export const pages = [
  { id: 'home', path: '/', label: { en: 'Home', pt: 'Início' } },
  { id: 'about', path: '/about', label: { en: 'About Me', pt: 'Sobre mim' } },
  { id: 'technologies', path: '/technologies', label: { en: 'Technologies', pt: 'Tecnologias' } },
  { id: 'projects', path: '/projects', label: { en: 'Projects', pt: 'Projetos' } },
  { id: 'contacts', path: '/contacts', label: { en: 'Contacts', pt: 'Contatos' } },
]

export const copy = {
  en: {
    role: 'Computer Engineering Student',
    about: 'Who I Am',
    bio: 'I’m a Computer Engineering student who likes to understand how things work under the hood. I’m building my technical skills with the goal of working in cybersecurity.',
    courseDuration: 'Course duration',
    stack: 'Technology Stack',
    contact: 'Feel free to get in touch by email or find me on GitHub and LinkedIn.',
    openProject: 'View project',
    backProjects: 'Back to projects',
    previous: 'Previous technology',
    next: 'Next technology',
    language: 'Switch to Portuguese',
    navigation: 'Portfolio navigation',
    skip: 'Skip to content',
    pageMissing: 'Page not found',
    backHome: 'Back to Home',
    portrait: 'Portrait of João Pedro',
    portfolio: 'Portfolio',
  },
  pt: {
    role: 'Estudante de Eng. da Computação',
    about: 'Quem sou eu',
    bio: 'Sou estudante de Engenharia da Computação e gosto de entender como as coisas funcionam por dentro. Estou desenvolvendo minhas habilidades técnicas com o objetivo de trabalhar com cibersegurança.',
    courseDuration: 'Tempo de curso',
    stack: 'Tecnologias',
    contact: 'Fique à vontade para entrar em contato por e-mail ou me encontrar no GitHub e no LinkedIn.',
    openProject: 'Ver projeto',
    backProjects: 'Voltar aos projetos',
    previous: 'Tecnologia anterior',
    next: 'Próxima tecnologia',
    language: 'Mudar para inglês',
    navigation: 'Navegação do portfólio',
    skip: 'Ir para o conteúdo',
    pageMissing: 'Página não encontrada',
    backHome: 'Voltar ao início',
    portrait: 'Retrato de João Pedro',
    portfolio: 'Portfólio',
  },
}
