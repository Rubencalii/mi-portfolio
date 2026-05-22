import type { ProjectContent } from "../../types";

export default {
  title: "Boda Elegante",
  theme: "light",
  tags: ["typescript", "next", "react", "css"],
  live: "https://boda-aitana-juanjo.vercel.app/",
  source: "https://github.com/Rubencalii/Aitana-Juanjo",
  year: "2024",
  role: "Desarrollador Freelance",
  description:
    "Web de boda personalizada con Next.js y TypeScript para un cliente real. Incluye cronología del evento, sección de confirmación de asistencia, galería de fotos e información del lugar — con un diseño romántico y elegante.<br/><br/>Desplegada en Vercel, optimizada para móvil y diseñada para reflejar la historia de la pareja.",
  components: [
    {
      type: "list",
      props: {
        title: "Características",
        items: [
          "Diseño personalizado que refleja la identidad y estética de la pareja",
          "Cronología del evento con animaciones de entrada",
          "Formulario de confirmación de asistencia funcional",
          "Galería de fotos responsive con lightbox",
          "Desplegada en Vercel con SSR y rendimiento optimizado",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
