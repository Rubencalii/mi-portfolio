import type { ProjectContent } from "../../types";

export default {
  title: "TFG 2026",
  theme: "dark",
  tags: ["php", "laravel", "mysql", "javascript", "css"],
  source: "https://github.com/Rubencalii/TFG_bueno_real_2026_HD",
  year: "2026",
  role: "Full Stack Developer",
  description:
    "My Final Degree Project — a full-featured web platform built with PHP and Laravel. Focuses on clean architecture, scalable design patterns, and real-world functionality developed throughout my studies.<br/><br/>The project demonstrates my ability to build production-ready applications with authentication, database management, and dynamic user interfaces.",
  components: [
    {
      type: "list",
      props: {
        title: "Key features",
        items: [
          "Secure authentication with Laravel Sanctum and session management",
          "Role-based access control (admin / user)",
          "Full CRUD with server-side validation and error feedback",
          "MVC architecture with SOLID principles and decoupled code",
          "Dynamic interface with modern JavaScript and CSS",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
