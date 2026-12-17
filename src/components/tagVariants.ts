export type TagVariant =
  | "three"
  | "websockets"
  | "react"
  | "redis"
  | "gray"
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "node"
  | "next"
  | "kubernetes"
  | "postgresql"
  | "ogl"
  | "glsl"
  | "php"
  | "laravel"
  | "vue"
  | "mysql"
  | "python"
  | "docker"
  | "fastapi";

export const tagLabels = {
  three: "Three.js",
  websockets: "WebSockets",
  react: "React",
  redis: "Redis",
  gray: "Gray",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  typescript: "TypeScript",
  node: "Node.js",
  next: "Next.js",
  kubernetes: "Kubernetes",
  postgresql: "PostgreSQL",
  ogl: "OGL.js",
  glsl: "GLSL",
  php: "PHP",
  laravel: "Laravel",
  vue: "Vue.js",
  mysql: "MySQL",
  python: "Python",
  docker: "Docker",
  fastapi: "FastAPI",
} as const satisfies Record<TagVariant, string>;
