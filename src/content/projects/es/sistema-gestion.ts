import type { ProjectContent } from "../../types";

export default {
  title: "Sistema de Gestión",
  theme: "dark",
  tags: ["typescript", "vue", "node", "postgresql"],
  source: "https://github.com/Rubencalii/Sistema-Gesti-n",
  year: "2024",
  role: "Full Stack Developer",
  description:
    "Sistema de gestión empresarial en TypeScript con operaciones CRUD, control de acceso por roles e informes para gestionar operaciones de negocio de manera eficiente.<br/><br/>Arquitectura limpia con separación clara entre el frontend, la capa de API y la base de datos — diseñado para ser mantenible y extensible.",
  components: [
    {
      type: "list",
      props: {
        title: "Funcionalidades principales",
        items: [
          "CRUD completo con TypeScript estricto en toda la pila",
          "Control de acceso basado en roles (RBAC) con permisos granulares",
          "Informes y exportación de datos en tiempo real",
          "Frontend Vue 3 con Composition API y estado reactivo",
          "API Node.js con PostgreSQL y migraciones versionadas",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
