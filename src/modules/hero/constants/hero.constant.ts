import type {
  EngineeringPillar,
  TechCategory,
} from "@/modules/hero/interfaces/hero.interface";

export const ENGINEERING_PILLARS: readonly EngineeringPillar[] = [
  {
    id: "devops",
    number: "01",
    category: {
      es: "DEVOPS & CLOUD",
      en: "DEVOPS & CLOUD",
    },
    metric: "Zero Downtime",
    highlight: {
      es: "Infraestructura & CI/CD",
      en: "Infrastructure & CI/CD",
    },
    chips: {
      es: ["Docker", "CI/CD Pipelines", "Blue-Green", "Nginx & Linux"],
      en: ["Docker", "CI/CD Pipelines", "Blue-Green", "Nginx & Linux"],
    },
  },
  {
    id: "backend",
    number: "02",
    category: {
      es: "BACKEND & DATA",
      en: "BACKEND & DATA",
    },
    metric: "Scalable Systems",
    highlight: {
      es: "Arquitectura & Colas",
      en: "Architecture & Queues",
    },
    chips: {
      es: ["Microservicios", "NestJS & Node", "PostgreSQL", "Redis & Colas"],
      en: ["Microservices", "NestJS & Node", "PostgreSQL", "Redis & Queues"],
    },
  },
  {
    id: "ai-first",
    number: "03",
    category: {
      es: "AI-FIRST",
      en: "AI-FIRST",
    },
    metric: "AI Integration",
    highlight: {
      es: "Agentes, MCPs & LLMs",
      en: "Agents, MCPs & LLMs",
    },
    chips: {
      es: ["LLMs & Prompts", "Agentes IA", "MCPs & Tools", "Workflows RAG"],
      en: ["LLMs & Prompts", "AI Agents", "MCPs & Tools", "RAG Workflows"],
    },
  },
  {
    id: "impact",
    number: "04",
    category: {
      es: "ENTREGA & NEGOCIO",
      en: "DELIVERY & IMPACT",
    },
    metric: "End-to-End Product",
    highlight: {
      es: "Diseño, Ops & Nivel B2",
      en: "Design, Ops & B2 English",
    },
    chips: {
      es: ["Entrega E2E", "Clean Code", "Optimización", "Inglés B2"],
      en: ["E2E Delivery", "Clean Code", "Optimization", "B2 English"],
    },
  },
] as const;

export const TECH_CATEGORIES: readonly TechCategory[] = [
  {
    id: "frontend",
    number: "01",
    title: "FRONTEND",
    subtitle: "UI & Client",
    items: [
      { name: "typescript", label: "TypeScript" },
      { name: "javascript", label: "JavaScript" },
      { name: "react", label: "React" },
      { name: "nextjs", label: "Next.js" },
      { name: "tailwind", label: "Tailwind" },
      { name: "astro", label: "Astro" },
      { name: "bootstrap", label: "Bootstrap" },
      { name: "mui", label: "MUI" },
    ],
  },
  {
    id: "backend",
    number: "02",
    title: "BACKEND",
    subtitle: "API & Services",
    items: [
      { name: "nodejs", label: "Node.js" },
      { name: "express", label: "Express" },
      { name: "nestjs", label: "NestJS" },
      { name: "python", label: "Python" },
      { name: "fastapi", label: "FastAPI" },
      { name: "php", label: "PHP" },
      { name: "laravel", label: "Laravel" },
    ],
  },
  {
    id: "data",
    number: "03",
    title: "DATOS",
    subtitle: "SQL & Cache",
    items: [
      { name: "postgresql", label: "PostgreSQL" },
      { name: "mysql", label: "MySQL" },
      { name: "redis", label: "Redis" },
      { name: "typeorm", label: "TypeORM" },
      { name: "prisma", label: "Prisma" },
      { name: "sqlite", label: "SQLite" },
      { name: "mongodb", label: "MongoDB" },
      { name: "sqlserver", label: "SQL Server" },
    ],
  },
  {
    id: "cloud",
    number: "04",
    title: "CLOUD & DEVOPS",
    subtitle: "CI/CD & Servers",
    items: [
      { name: "docker", label: "Docker" },
      { name: "githubactions", label: "GitHub Actions" },
      { name: "nginx", label: "Nginx" },
      { name: "traefik", label: "Traefik" },
      { name: "linux", label: "Linux" },
      { name: "git", label: "Git" },
      { name: "github", label: "GitHub" },
    ],
  },
] as const;
