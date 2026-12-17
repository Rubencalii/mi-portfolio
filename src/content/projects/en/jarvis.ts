import type { ProjectContent } from "../../types";

export default {
  title: "JARVIS",
  theme: "dark",
  tags: ["python", "fastapi", "docker", "websockets", "three"],
  year: "2026",
  role: "Design, development and deployment",
  description:
    "A personal assistant that lives on a home server and is driven through Telegram, voice and a web HUD. It turns every request into a step-by-step plan, asks for permission according to each step's risk, narrates what it does and always ends with a clear status: completed, partial, failed, cancelled or simulated.<br/><br/>When something fails it explains the real reason and how to fix it, instead of pretending it worked.",
  components: [
    {
      type: "list",
      props: {
        title: "What it does",
        items: [
          "Daily life: morning briefing, calendar, reminders, routines and a weekly summary",
          "Study: my own question bank with spaced repetition and a daily quiz on Telegram",
          "Money: expenses by category, budgets, receipt reading from a photo and a monthly report",
          "Cybersecurity: CTF lab, vulnerability watch over my repositories (OSV.dev) and a leaked-password checker",
          "Windows laptop control: status, opening whitelisted apps and locking the screen",
          "Voice: Telegram voice notes with spoken replies and a wake word on the PC",
        ],
      },
    },
    {
      type: "imageText",
      props: {
        imagePosition: "right",
        src: "/projects/jarvis-hud-movil.webp",
        alt: "JARVIS HUD on a phone asking permission for an action",
        border: true,
        component: {
          type: "text",
          props: {
            title: "Architecture",
            text: "Three Docker containers on an Ubuntu server: the core (FastAPI, task engine, SQLite and the HUD), the Telegram bot (with local speech synthesis) and a local language model as an offline fallback. The main model and speech-to-text go through an API.<br/><br/>A systemd timer checks GitHub every 10 minutes: it builds the new version separately, runs over 220 tests and only deploys if they pass. Otherwise it alerts on Telegram and keeps the previous version. Every night a backup goes to a separate disk, with rotation and an encrypted weekly off-site copy.",
          },
        },
      },
    },
    {
      type: "list",
      props: {
        title: "Security",
        items: [
          "Per-tool risk levels and modes (observer, supervised, assisted, autonomous): anything that changes something asks for permission, and critical actions can require a two-factor code (TOTP)",
          "Chained audit log: every action stores the hash of the previous one, so nothing can be deleted or altered unnoticed",
          "The laptop only accepts a dedicated SSH key, restricted to the server, with a pinned host key and an app whitelist: the AI never writes commands",
          "Server with key-only SSH, per-network firewall rules, automatic updates and non-root containers",
          "Secrets kept out of the repository and checked before every push; the password checker uses k-anonymity",
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "Stack",
        text: "Python 3.12 · FastAPI · SQLite · WebSockets · Docker Compose · Ubuntu Server · systemd · UFW · Groq (LLM and Whisper) · Ollama · Piper TTS · ffmpeg/Opus · Telegram Bot API · Three.js and MapLibre in the HUD · pytest · GitHub Actions.",
      },
    },
  ],
} as const satisfies ProjectContent;
