import type { ProjectContent } from "../../types";

export default {
  title: "JARVIS",
  theme: "dark",
  tags: ["python", "fastapi", "docker", "websockets", "three"],
  year: "2026",
  role: "Diseño, desarrollo y despliegue",
  description:
    "Asistente personal que vive en un servidor casero y se maneja por Telegram, por voz y desde un HUD web. Convierte cada petición en un plan con pasos, pide permiso según el riesgo de cada paso, narra lo que hace y termina siempre con un estado claro: completada, parcial, fallida, cancelada o simulada.<br/><br/>Si algo falla, explica el motivo real y cómo arreglarlo, en vez de inventarse que ha funcionado.",
  components: [
    {
      type: "list",
      props: {
        title: "Qué hace",
        items: [
          "Día a día: briefing por la mañana, agenda, recordatorios, rutinas y resumen semanal",
          "Estudio: banco de preguntas propio con repaso espaciado y un test diario por Telegram",
          "Dinero: gastos por categoría, presupuestos, lectura de tickets por foto e informe mensual",
          "Ciberseguridad: laboratorio CTF, vigilancia de vulnerabilidades de mis repositorios (OSV.dev) y comprobador de contraseñas filtradas",
          "Control de un portátil Windows: estado, abrir apps de una lista blanca y bloquear la pantalla",
          "Voz: notas de voz en Telegram con respuesta hablada y palabra de activación en el PC",
        ],
      },
    },
    {
      type: "imageText",
      props: {
        imagePosition: "right",
        src: "/projects/jarvis-hud-movil.webp",
        alt: "HUD de JARVIS en el móvil pidiendo permiso para una acción",
        border: true,
        component: {
          type: "text",
          props: {
            title: "Arquitectura",
            text: "Tres contenedores Docker en un servidor Ubuntu: el núcleo (FastAPI, motor de tareas, SQLite y el HUD), el bot de Telegram (con síntesis de voz local) y un modelo de lenguaje local como plan B sin internet. El modelo principal y la transcripción de voz van por API.<br/><br/>Un temporizador de systemd mira GitHub cada 10 minutos: construye la versión nueva aparte, ejecuta más de 220 pruebas y solo despliega si pasan. Si no, avisa por Telegram y sigue la versión anterior. Cada noche se hace una copia de seguridad en un disco aparte, con rotación y copia semanal cifrada fuera de casa.",
          },
        },
      },
    },
    {
      type: "list",
      props: {
        title: "Seguridad",
        items: [
          "Niveles de riesgo por herramienta y modos (observador, supervisado, asistido, autónomo): lo que cambia algo pide permiso, y lo crítico puede exigir un código de doble factor (TOTP)",
          "Auditoría encadenada: cada acción guarda el hash de la anterior, así que nada se puede borrar o cambiar sin que se note",
          "El portátil solo acepta una llave SSH exclusiva, limitada al servidor, con la huella fijada y una lista blanca de apps: la IA nunca escribe comandos",
          "Servidor con SSH solo por llave, cortafuegos por red, actualizaciones automáticas y contenedores sin root",
          "Secretos fuera del repositorio y revisados antes de cada subida; el comprobador de contraseñas usa k-anonymity",
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "Stack",
        text: "Python 3.12 · FastAPI · SQLite · WebSockets · Docker Compose · Ubuntu Server · systemd · UFW · Groq (LLM y Whisper) · Ollama · Piper TTS · ffmpeg/Opus · API de bots de Telegram · Three.js y MapLibre en el HUD · pytest · GitHub Actions.",
      },
    },
  ],
} as const satisfies ProjectContent;
