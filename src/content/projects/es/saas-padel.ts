import type { ProjectContent } from "../../types";

export default {
  title: "SaaS Padel",
  theme: "dark",
  tags: ["php", "laravel", "mysql", "javascript"],
  source: "https://github.com/Rubencalii/SaaS_Padel",
  year: "2024",
  role: "Full Stack Developer",
  description:
    "Plataforma SaaS completa para la gestión de pistas de pádel y reservas. Desarrollada con PHP y Laravel, permite a los clubes gestionar horarios, jugadores y reservas desde un único panel de administración.<br/><br/>Arquitectura multi-tenant, autenticación de usuarios, sistema de reservas e interfaz responsive diseñada tanto para managers como para jugadores.",
  components: [
    {
      type: "list",
      props: {
        title: "Funcionalidades principales",
        items: [
          "Multi-tenant con datos completamente aislados por club",
          "Sistema de reservas con gestión de horarios y disponibilidad",
          "Panel de administración para gestores de club",
          "Autenticación y roles diferenciados (admin / jugador)",
          "API RESTful preparada para integración con aplicación móvil",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
