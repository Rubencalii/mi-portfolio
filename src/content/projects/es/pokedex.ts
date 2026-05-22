import type { ProjectContent } from "../../types";

export default {
  title: "Pokédex",
  theme: "light",
  tags: ["javascript", "html", "css"],
  source: "https://github.com/Rubencalii/Pokedex",
  year: "2023",
  role: "Desarrollador Frontend",
  description:
    "Uno de mis primeros proyectos — una app Pokédex en JavaScript vanilla para practicar conceptos fundamentales del desarrollo web. Interactúa con la PokéAPI para obtener datos en tiempo real de cada Pokémon.<br/><br/>Open source y un buen ejemplo de fetching asíncrono, manipulación del DOM y diseño responsive.",
  components: [
    {
      type: "list",
      props: {
        title: "Características",
        items: [
          "Integración con PokéAPI para obtener datos reales de cada Pokémon",
          "Búsqueda y filtrado en tiempo real sin frameworks",
          "Paginación con carga bajo demanda (lazy loading)",
          "Manipulación del DOM con JavaScript vanilla",
          "Diseño responsive con CSS puro",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
