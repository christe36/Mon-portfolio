// src/data/portfolioData.ts
export const portfolioData = {
  hero: {
    name: 'Christ Emmanuel',
    title: 'Développeur Full Stack',
    description: "Passionné par la création d'applications web modernes et performantes. Transforme des idées en solutions digitales concrètes.",
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop',
    cvUrl: 'https://example.com/cv.pdf',
    socials: {
      github: 'https://github.com/username',
      linkedin: 'https://linkedin.com/in/username',
      email: 'email@example.com',
      whatsapp: 'https://wa.me/1234567890',
    },
    stats: [
      { value: '5+', label: 'Années' },
      { value: '20+', label: 'Projets' },
      { value: '15+', label: 'Clients' },
    ],
  },
  about: {
    description: "Développeur Full Stack passionné avec 5+ ans d'expérience dans la création d'applications web performantes et scalables. Spécialisé en React, TypeScript et Node.js, je conçois des solutions modernes qui allient design, performance et maintenabilité.",
    skills: ['React', 'TypeScript', 'Node.js', 'Next.js', 'Tailwind CSS', 'Django', 'Django_Restframework', 'javaScript', 'MongoDb',],
    expertise: [
      {
        category: 'Frontend',
        skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        percentage: 95,
      },
      {
        category: 'Backend',
        skills: ['Node.js', 'Express', 'Nest.js', 'PostgreSQL', 'REST API'],
        percentage: 92,
      },
      {
        category: 'Database',
        skills: ['PostgreSQL', 'MongoDB', 'Firebase', 'Redis'],
        percentage: 88,
      },
      {
        category: 'DevOps',
        skills: ['Docker', 'Git', 'CI/CD', 'GitHub Actions', 'Linux'],
        percentage: 85,
      },
      {
        category: 'Cloud',
        skills: ['AWS', 'Google Cloud', 'Netlify', 'Vercel'],
        percentage: 82,
      },
    ],
    techStack: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Node.js' },
      { name: 'Next.js' },
      { name: 'Tailwind CSS' },
      { name: 'PostgreSQL' },
      { name: 'Docker' },
      { name: 'Vite' },
    ],
  },
  projects: [
    
    {
      id: 2,
      title: 'Application de Gestion de Tâches',
      description: 'App collaborative pour gérer des projets et tâches en temps réel.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop',
      github: 'https://github.com/username/taskapp',
      demo: 'https://example.com/taskapp',
      stack: ['React', 'Firebase', 'Tailwind CSS'],
      date: 'Novembre 2024',
      status: 'Production',
    },
    
    {
      id: 4,
      title: 'Réseau Social Professionnel',
      description: 'Plateforme de mise en réseau avec messaging et notifications.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      github: 'https://github.com/username/social',
      demo: 'https://example.com/social',
      stack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      date: 'Septembre 2024',
      status: 'Production',
    },
    
    {
      id: 6,
      title: 'Portfolio Personnel',
      description: 'Portfolio moderne avec animations fluides et design responsive.',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
      github: 'https://github.com/username/portfolio',
      demo: 'https://example.com',
      stack: ['React', 'TypeScript', 'Mantine', 'Vite'],
      date: 'Décembre 2024',
      status: 'Production',
    },
  ],
  timeline: {
    experiences: [
      {
        title: 'Senior Developer',
        company: 'Tech Company',
        location: 'Paris, France',
        period: '2022 - Présent',
        description: "Lead technique sur la refonte front-end, optimisation des performances, mentoring.",
      },
      {
        title: 'Full Stack Developer',
        company: 'Startup Innov',
        location: 'Lyon, France',
        period: '2019 - 2022',
        description: 'Conception et déploiement de features côté API et UI.',
      },
      {
        title: 'Web Developer',
        company: 'Agence Web',
        location: 'Télétravail',
        period: '2017 - 2019',
        description: 'Sites vitrines, intégration responsive et optimisation SEO.',
      },
    ],
    education: [
      {
        degree: 'Master en Informatique',
        school: 'Université Paris-Saclay',
        period: '2018 - 2020',
        description: 'Spécialisation en développement web et architecture.',
      },
      {
        degree: 'Licence Informatique',
        school: "Université de Grenoble",
        period: '2015 - 2018',
        description: 'Fondamentaux en algorithmique et programmation.',
      },
      {
        degree: 'Licence Informatique',
        school: "Université de Grenoble",
        period: '2015 - 2018',
        description: 'Fondamentaux en algorithmique et programmation.',
      },
    ],
  },
  pricing: [
    {
      id: 'basic',
      name: 'Site Vitrine (Basic)',
      price: '400€',
      features: ['Design responsive', '1-3 pages', 'Formulaire de contact', 'SEO de base'],
    },
    {
      id: 'standard',
      name: 'Site Pro (Standard)',
      price: '900€',
      features: ['Design personnalisé', 'Pages illimitées', 'CMS léger', 'Optimisation performance'],
    },
    {
      id: 'premium',
      name: 'Application Web (Premium)',
      price: 'À partir de 2500€',
      features: ['Architecture complète', 'API & Auth', 'Tests & CI/CD', 'Maintenance 3 mois'],
    },
  ],
  
};
