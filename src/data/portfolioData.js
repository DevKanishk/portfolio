export const profile = {
  name: 'Kanishk Singh',
  username: 'kanishk',
  role: 'Java & React Developer',
  location: 'India',
  intro:
    'Java and React developer building REST APIs, Spring Boot services, and full-stack applications, with production experience in C#/.NET and React Native for a WhatsApp-based CRM platform.',
  summary:
    'Strong foundation in Core Java, the Spring ecosystem, and ORM-based data access (Hibernate/JDBC), backed by hands-on work in query optimization, campaign automation, and system reliability. Currently deepening expertise in microservices, messaging systems, and CI/CD to build scalable, production-ready Java applications.',
  email: 'kanishksingh7861@gmail.com',
  phone: '7559292452',
  github: 'https://github.com/DevKanishk',
  linkedin: 'https://linkedin.com/in/kanishk-singh-dev',
  resume: 'resume.pdf',
}

export const capabilities = [
  {
    icon: 'frontend',
    title: 'Frontend & Mobile',
    description:
      'Responsive web and mobile experiences built with React, React Native, and Redux.',
    bullets: [
      'React, React Native, Redux, TypeScript',
      'Responsive HTML5 and CSS3',
      'Material UI, Vite-based tooling',
    ],
    skills: ['React', 'React Native', 'Redux', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    icon: 'backend',
    title: 'Backend Engineering',
    description:
      'Secure APIs, business logic, background jobs, and microservices across Java and .NET.',
    bullets: [
      'Java, Spring Boot, Spring MVC, Spring Data JPA, Spring Security',
      'C#, ASP.NET Core, Hangfire',
      'Hibernate, JDBC, JWT, OAuth2, Microservices, Kafka',
    ],
    skills: ['Java', 'Spring Boot', 'C#', 'ASP.NET Core', 'Hibernate', 'JDBC', 'JWT', 'OAuth2', 'Kafka'],
  },
  {
    icon: 'cloud',
    title: 'Data, Tools & Integrations',
    description:
      'End-to-end integrations across databases, build tooling, CI/CD, and messaging platforms.',
    bullets: [
      'MySQL, SQL Server, PostgreSQL, MongoDB, Firebase',
      'Maven, Gradle, JUnit, Docker, Git, GitHub Actions, Jenkins, Ansible, Terraform',
      'WhatsApp Business API, Meta Cloud API, REST APIs, Webhooks',
    ],
    skills: ['MySQL', 'SQL Server', 'PostgreSQL', 'MongoDB', 'Firebase', 'Docker', 'Git', 'WhatsApp API'],
  },
]

export const experiences = [
  {
    company: 'STW Services',
    role: 'Software Developer — Full-Time',
    period: 'May 2025 — Present',
    location: 'India',
    monogram: 'STW',
    description:
      'Building and maintaining C#/.NET backend services and a React Native mobile app for STW Bot, a WhatsApp campaign automation platform.',
    highlights: [
      'Resolved scheduling and message-status issues through corrected message-lookup logic, UTC conversion, Hangfire job creation, and query/SQL index optimization, raising campaign message delivery success rate from ~4% to 96%.',

      'Architected a Spring Boot microservice migration path for STW Bot\'s messaging layer, designing JPA-backed Message and OutboxEvent entities, a transactional outbox pattern for at-least-once event delivery, and a RabbitMQ-based publisher to decouple downstream services from the messaging database.',

      'Upgraded Meta Graph API to the latest stable version and migrated URL identifiers from integer IDs to GUIDs, improving platform security and maintainability.',

      'Developed a React Native mobile application (STW Bot Mobile) with 15+ screens covering dashboard, inbox, contacts, campaigns, form builder, segments, and marketing lists, including API integration and authentication.',

      'Fixed WhatsApp Flow and message status issues by correcting C# message-lookup logic and improving structured error logging, increasing reliability of automation workflows.',
    ],
  },
  
  {
    company: 'Exotel Techcom Pvt. Ltd.',
    role: 'Tech Support Intern',
    period: 'Jul 2024 — Oct 2024',
    location: 'India',
    monogram: 'EX',
    description:
      'Diagnostic automation and data-quality work across billing and backend systems.',
    highlights: [
      'Developed Python and MySQL diagnostic automation to streamline system health checks and reduce technical downtime.',
      'Identified and resolved data inconsistencies in billing and backend systems by writing optimized MySQL queries for validation and performance analysis.',
      'Used Linux commands and shell scripting to analyze application/system logs, identify root causes, and support timely resolution.',
    ],
  },
  {
    company: 'DJUBO',
    role: 'Java & React Development Intern',
    period: 'Jan 2023 — Sep 2023',
    location: 'India',
    monogram: 'DJ',
    description:
      'Frontend module development and REST API work under senior developer guidance.',
    highlights: [
      'Developed and maintained React-based frontend modules including Flow Builder UI, template management, campaign logs, message preview, and delivery/read/unread status tracking.',
      'Built REST API endpoints using Core Java and debugged frontend-backend integration issues, gaining hands-on exposure to production codebases and Agile workflows.',
    ],
  },
]

export const projects = [
  {
    name: 'IRONLOG — Gym & Fitness Management Platform',
    period: '2026',
    status: 'In progress',
    description:
      'A full-stack fitness platform using Spring Boot microservices (User, Activity, Workout, Trainer, Admin) with Eureka service discovery, Spring Cloud Config, and an API Gateway, supporting three roles — Members, Trainers, and Administrators — across workout tracking, appointment booking, and membership management.',
    impact:
      'Secure Keycloak/OAuth2 PKCE authentication, polyglot persistence (PostgreSQL + MongoDB), event-driven RabbitMQ communication, a Gemini-powered recommendation service, and a React (Vite, Redux Toolkit, Material UI) frontend — fully containerized with Docker.',
    stack: ['Java', 'Spring Boot', 'Microservices', 'Keycloak', 'OAuth2', 'PostgreSQL', 'MongoDB', 'RabbitMQ', 'React', 'Redux Toolkit', 'Docker'],
    links: [{ label: 'Source', href: 'https://github.com/DevKanishk' }],
    featured: true,
  },
  {
    name: 'STW Bot Mobile',
    period: '2025',
    status: 'Production',
    description:
      'A React Native companion app for the STW Bot WhatsApp CRM platform with 15+ screens covering dashboard, inbox, contacts, campaigns, form builder, segments, and marketing lists.',
    impact: 'Extended core WhatsApp campaign platform workflows to mobile users with authenticated API access.',
    stack: ['React Native', 'REST API', 'Authentication'],
    links: [],
    featured: true,
  },
  {
    name: 'STW Bot — WhatsApp Campaign Engine',
    period: '2025 — Present',
    status: 'Production',
    description:
      'C#/.NET backend services powering a WhatsApp business campaign automation platform, including message scheduling, delivery tracking, and Meta Graph API integration.',
    impact: 'Raised campaign message delivery success rate from roughly 4% to 96%.',
    stack: ['C#', 'ASP.NET Core', 'Hangfire', 'SQL Server', 'WhatsApp Business API', 'Meta Cloud API'],
    links: [],
    featured: true,
  },
  {
    name: 'Disney+ Clone',
    period: '2022',
    status: 'Complete',
    description:
      'A full-featured streaming platform clone with a responsive, multi-category content browsing interface, live-reloading development environment, and optimized production builds using Webpack and Babel configuration.',
    impact: 'Integrated Firebase for authentication, real-time database updates, and secure session management, with React and Redux for centralized state management across content listings, sessions, and category views.',
    stack: ['React', 'Redux', 'Firebase', 'Webpack', 'Babel'],
    links: [{ label: 'Source', href: 'https://github.com/DevKanishk' }],
  },
]

export const education = [
  {
    school: 'JAIN (Deemed-to-be University), Bengaluru',
    credential: 'B.Tech',
    period: '2024',
  },
]

export const certifications = [
  'Diploma in C & C++ Programming',
  'Diploma in Python Programming',
  'PDAC (Python Development & Coding)',
]
