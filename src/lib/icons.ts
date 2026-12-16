import type { IconName } from "@/types";

/**
 * Maps every icon the site uses to its Iconify class (collection and name joined by two hyphens).
 * Class names are written out in full so Tailwind can find them at build time.
 * To swap an icon, change one string here.
 */
export const ICON_CLASSES: Record<IconName, string> = {
  // Interface (lucide)
  check: "icon-[lucide--check]",
  expand: "icon-[lucide--maximize-2]",
  chevronUp: "icon-[lucide--chevron-up]",
  chevronDown: "icon-[lucide--chevron-down]",
  chevronLeft: "icon-[lucide--chevron-left]",
  lightbulb: "icon-[lucide--lightbulb]",
  arrowUpRight: "icon-[lucide--arrow-up-right]",
  arrowRight: "icon-[lucide--arrow-right]",
  menu: "icon-[lucide--menu]",
  mail: "icon-[lucide--mail]",
  close: "icon-[lucide--x]",

  // Social (mdi)
  email: "icon-[mdi--email]",
  linkedin: "icon-[mdi--linkedin]",
  github: "icon-[mdi--github]",

  // Technologies (logos are multicolor, devicon-plain and mdi take the text color)
  php: "icon-[logos--php]",
  java: "icon-[logos--java]",
  nginx: "icon-[logos--nginx]",
  docker: "icon-[logos--docker-icon]",
  python: "icon-[logos--python]",
  spring: "icon-[logos--spring-icon]",
  huggingFace: "icon-[logos--hugging-face-icon]",
  mysql: "icon-[devicon-plain--mysql]",
  postgresql: "icon-[devicon-plain--postgresql]",
  server: "icon-[mdi--server]",
  nodejs: "icon-[logos--nodejs-icon]",
  mongodb: "icon-[logos--mongodb-icon]",
  django: "icon-[devicon-plain--django]",
  yii: "icon-[logos--yii]",
  vue: "icon-[logos--vue]",
  typescript: "icon-[logos--typescript-icon]",
  tailwind: "icon-[logos--tailwindcss-icon]",
  sqlite: "icon-[devicon-plain--sqlite]",
  mistral: "icon-[logos--mistral-ai-icon]",
  rag: "icon-[lucide--database-search]",
};
