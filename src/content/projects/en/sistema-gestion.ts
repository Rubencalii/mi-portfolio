import type { ProjectContent } from "../../types";

export default {
  title: "Sistema de Gestión",
  theme: "dark",
  tags: ["typescript", "vue", "node", "postgresql"],
  source: "https://github.com/Rubencalii/Sistema-Gesti-n",
  year: "2024",
  role: "Full Stack Developer",
  description:
    "A business management system built with TypeScript. Provides CRUD operations, role-based access control, and reporting features for managing business operations efficiently.<br/><br/>Clean architecture with a clear separation of concerns between the frontend, API layer, and database — designed to be maintainable and extensible.",
  components: [
    {
      type: "list",
      props: {
        title: "Key features",
        items: [
          "Full CRUD with strict TypeScript across the entire stack",
          "Role-based access control (RBAC) with granular permissions",
          "Real-time reporting and data export",
          "Vue 3 frontend with Composition API and reactive state",
          "Node.js API with PostgreSQL and versioned migrations",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
