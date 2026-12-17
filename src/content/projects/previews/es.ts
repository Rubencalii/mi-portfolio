import type { ProjectPreview } from "../../types";

export default [
  {
    title: "JARVIS",
    slug: "jarvis",
    thumbnail: "/projects/jarvis-hud.webp",
    description: "Asistente personal en un servidor casero",
  },
  {
    title: "TFG 2026",
    slug: "tfg",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop&q=80",
    description: "Trabajo de Fin de Grado",
  },
  {
    title: "SaaS Padel",
    slug: "saas-padel",
    thumbnail: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&h=600&fit=crop&q=80",
    description: "Plataforma de reserva de pistas",
  },
  {
    title: "Boda Elegante",
    slug: "aitana-juanjo",
    thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop&q=80",
    description: "Web de boda",
  },
  {
    title: "Sistema de Gestión",
    slug: "sistema-gestion",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80",
    description: "Sistema de gestión empresarial",
  },
  {
    title: "Pokédex",
    slug: "pokedex",
    thumbnail: "https://images.unsplash.com/photo-1613771404721-1f92d799e49f?w=800&h=600&fit=crop&q=80",
    description: "Proyecto de aprendizaje open-source",
  },
] as const satisfies ProjectPreview[];
