import type { ProjectContent } from "../../types";

export default {
  title: "Elegant Wedding",
  theme: "light",
  tags: ["typescript", "next", "react", "css"],
  live: "https://boda-aitana-juanjo.vercel.app/",
  source: "https://github.com/Rubencalii/Aitana-Juanjo",
  year: "2024",
  role: "Freelance Developer",
  description:
    "Custom wedding website built with Next.js and TypeScript for a real client. Includes an event timeline, RSVP section, photo gallery, and venue information — all in a romantic and elegant design.<br/><br/>Deployed on Vercel, optimized for mobile, and designed to perfectly reflect the couple's story.",
  components: [
    {
      type: "list",
      props: {
        title: "Features",
        items: [
          "Bespoke design reflecting the couple's identity and aesthetic",
          "Event timeline with scroll-triggered animations",
          "Functional RSVP confirmation form",
          "Responsive photo gallery with lightbox",
          "Deployed on Vercel with SSR and optimised performance",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
