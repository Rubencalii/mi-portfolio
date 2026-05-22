import type { ProjectContent } from "../../types";

export default {
  title: "TFG 2026",
  theme: "dark",
  tags: ["php", "laravel", "mysql", "javascript", "css"],
  source: "https://github.com/Rubencalii/TFG_bueno_real_2026_HD",
  year: "2026",
  role: "Full Stack Developer",
  description:
    "Mi Trabajo de Fin de Grado — una plataforma web completa con PHP y Laravel. Arquitectura limpia, patrones de diseño escalables y funcionalidades del mundo real desarrolladas a lo largo de mis estudios.<br/><br/>El proyecto demuestra mi capacidad para construir aplicaciones listas para producción con autenticación, gestión de base de datos e interfaces dinámicas.",
  components: [
    {
      type: "list",
      props: {
        title: "Funcionalidades principales",
        items: [
          "Autenticación segura con Laravel Sanctum y gestión de sesiones",
          "Control de acceso basado en roles (admin / usuario)",
          "CRUD completo con validación server-side y feedback de errores",
          "Arquitectura MVC con principios SOLID y código desacoplado",
          "Interfaz dinámica con JavaScript y CSS moderno",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
