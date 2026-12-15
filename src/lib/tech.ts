import type { TechKey } from "@/types";

/** Accessible names for technology icons. */
export const TECH_LABELS: Record<TechKey, string> = {
  php: "PHP",
  java: "Java",
  nginx: "Nginx",
  docker: "Docker",
  python: "Python",
  huggingFace: "Hugging Face",
  spring: "Spring Boot",
  mysql: "MySQL",
  postgresql: "PostgreSQL",
  server: "Servers",
  github: "GitHub",
  nodejs: "Node.js",
  mongodb: "MongoDB",
  django: "Django",
  yii: "Yii2 (PHP)",
  vue: "Vue.js",
  typescript: "TypeScript",
  tailwind: "Tailwind CSS",
  sqlite: "SQLite",
  mistral: "Mistral",
  rag: "RAG (retrieval-augmented generation)",
};

/** Technologies whose icon is a single color and should follow the text color. */
export const MONOCHROME_TECH: ReadonlySet<TechKey> = new Set<TechKey>([
  "mysql",
  "postgresql",
  "server",
  "github",
  "django",
  "rag",
  "sqlite",
]);
