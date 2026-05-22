import type { ProjectContent } from "../../types";

export default {
  title: "SaaS Padel",
  theme: "dark",
  tags: ["php", "laravel", "mysql", "javascript"],
  source: "https://github.com/Rubencalii/SaaS_Padel",
  year: "2024",
  role: "Full Stack Developer",
  description:
    "A full SaaS platform for managing padel courts and reservations. Built with PHP and Laravel, it allows clubs to manage schedules, players, and bookings from a single admin panel.<br/><br/>Features multi-tenant architecture, user authentication, booking system, and a responsive interface designed for both club managers and players.",
  components: [
    {
      type: "list",
      props: {
        title: "Key features",
        items: [
          "Multi-tenant with fully isolated data per club",
          "Booking system with schedule and availability management",
          "Admin panel for club managers",
          "Differentiated authentication and roles (admin / player)",
          "RESTful API ready for mobile app integration",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
