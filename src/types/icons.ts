/** Every icon the site can render. Add a name here and in `src/lib/icons.ts`. */
export type IconName =
  // Interface
  | "check"
  | "chevronUp"
  | "chevronDown"
  | "chevronLeft"
  | "listChecks"
  | "lightbulb"
  | "rocket"
  | "arrowUpRight"
  | "arrowRight"
  | "menu"
  | "mail"
  | "close"
  | "briefcase"
  | "layers"
  | "building"
  // Social
  | "email"
  | "linkedin"
  | "github"
  // Technologies
  | "php"
  | "java"
  | "nginx"
  | "docker"
  | "python"
  | "huggingFace"
  | "spring"
  | "mysql"
  | "postgresql"
  | "server"
  | "nodejs"
  | "mongodb"
  | "django";

export type SocialPlatform = Extract<IconName, "email" | "linkedin" | "github">;

export type TechKey = Extract<
  IconName,
  | "php"
  | "java"
  | "nginx"
  | "docker"
  | "python"
  | "huggingFace"
  | "spring"
  | "mysql"
  | "postgresql"
  | "server"
  | "github"
  | "nodejs"
  | "mongodb"
  | "django"
>;
