import type { ProjectContent } from "../../types";

export default {
  title: "Pokédex",
  theme: "light",
  tags: ["javascript", "html", "css"],
  source: "https://github.com/Rubencalii/Pokedex",
  year: "2023",
  role: "Frontend Developer",
  description:
    "One of my first web projects — a Pokédex app built in vanilla JavaScript to practice core web development concepts. Interacts with the PokéAPI to fetch real-time data for each Pokémon.<br/><br/>Open source and a good example of async data fetching, DOM manipulation, and responsive design.",
  components: [
    {
      type: "list",
      props: {
        title: "Features",
        items: [
          "PokéAPI integration for real-time Pokémon data",
          "Live search and filtering without any framework",
          "Pagination with on-demand loading (lazy loading)",
          "DOM manipulation with vanilla JavaScript",
          "Responsive design with pure CSS",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
