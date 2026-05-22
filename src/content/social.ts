export const social = [
  { url: "https://github.com/Rubencalii", name: "github" },
  { url: "https://www.linkedin.com/in/ruben-corral-romero-0875793a9/", name: "linkedin" },
] as const satisfies { url: string; name: "github" | "instagram" | "linkedin" | "x" | "mail" }[];
