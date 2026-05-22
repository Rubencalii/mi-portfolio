# Portfolio de Ruben Corral — Documentación

Portfolio personal interactivo basado en Three.js, Vue 3 y TypeScript. Incluye una escena 3D inmersiva, animaciones GSAP, soporte bilingüe (ES/EN) y sección de proyectos.

---

## Stack tecnológico

| Tecnología | Uso |
|---|---|
| Vue 3 + TypeScript | Framework principal |
| Three.js + WebGL | Escena 3D e interactividad |
| GSAP | Animaciones y transiciones |
| Vite | Bundler y dev server |
| SCSS | Estilos |
| Howler.js | Audio y sprites de sonido |

---

## Estructura del proyecto

```
src/
├── assets/
│   ├── images/projects/   # Screenshots de proyectos (webp)
│   ├── models/            # Modelos 3D (.glb): avatar, room, lab, contact
│   ├── textures/          # Texturas para la escena 3D
│   ├── thumbnails/        # Miniaturas de proyectos
│   └── videos/            # Vídeos de demo de proyectos
├── components/            # Componentes Vue reutilizables
├── content/
│   ├── projects/
│   │   ├── en/            # Descripción de proyectos en inglés
│   │   ├── es/            # Descripción de proyectos en español
│   │   └── previews/      # Miniaturas y resúmenes para el listado
│   └── social.ts          # Links de redes sociales
├── features/
│   ├── home/              # Componentes de la página principal
│   ├── projects/          # Página de detalle de proyecto
│   └── sounds/            # Sistema de audio
├── i18n/                  # Internacionalización (ES/EN)
├── three/                 # Motor 3D: escenas, objetos, shaders
└── main.ts
```

---

## Configuración inicial

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build
```

---

## Variables de entorno

Archivo `.env` en la raíz:

| Variable | Valor | Descripción |
|---|---|---|
| `VITE_SHOW_ATTRIBUTION` | `false` | Oculta el crédito al creador original |

---

## Idiomas (i18n)

El portfolio soporta **español (ES)** e **inglés (EN)**. Los archivos de traducción están en:

```
src/i18n/messages/namespaces/common/
├── en.json    # Traducciones en inglés
└── es.json    # Traducciones en español
```

Para añadir una nueva clave de traducción:
1. Añade la clave en `en.json` con su valor en inglés
2. Añade la misma clave en `es.json` con su valor en español
3. Úsala en cualquier componente con `t("nombre-clave")`

---

## Proyectos

Los proyectos se gestionan en `src/content/projects/`. Para **añadir un nuevo proyecto**:

1. Crea el archivo `src/content/projects/en/mi-proyecto.ts`
2. Crea el archivo `src/content/projects/es/mi-proyecto.ts`
3. Añade el slug `"mi-proyecto"` al array `projectIds` en `src/content/projects/index.ts`
4. Añade la entrada a `src/content/projects/previews/en.ts` y `es.ts`
5. Coloca la miniatura en `src/assets/thumbnails/mi-proyecto.webp`

### Formato de un archivo de proyecto

```typescript
export default {
  title: "Nombre del proyecto",
  theme: "dark",           // "dark" | "light"
  tags: ["typescript", "vue", "mysql"],
  live: "https://...",     // opcional
  source: "https://github.com/Rubencalii/...",
  description: "Descripción del proyecto...",
  components: [
    // Lista de media/texto a mostrar en la página de detalle
  ],
} satisfies ProjectContent;
```

### Tags disponibles

`php` · `laravel` · `typescript` · `javascript` · `vue` · `react` · `next` · `node` · `mysql` · `postgresql` · `html` · `css` · `python` · `three` · `websockets` · `glsl`

---

## Avatar 3D

El avatar está en `src/assets/models/avatar.glb`. Es un modelo 3D customizado.

Tu imagen de referencia está en `src/assets/textures/avatar-custom.png` y también en `mi-avatar/01_front_main.png`.

> **Pendiente**: Para un avatar 3D personalizado que se parezca a tu imagen 2D, necesitarías crear un modelo `.glb` propio (usando Blender u otro software 3D). Por ahora el portfolio usa el modelo original del repositorio de referencia.

---

## Redes sociales

Edita `src/content/social.ts` para actualizar los links. Los iconos disponibles son: `mail`, `github`, `linkedin`, `instagram`, `x`.

```typescript
export const social = [
  { url: "mailto:rubencorralromero2018@gmail.com", name: "mail" },
  { url: "https://github.com/Rubencalii", name: "github" },
  // { url: "https://linkedin.com/in/tu-perfil", name: "linkedin" },
];
```

---

## Despliegue en Vercel

```bash
# 1. Instala Vercel CLI
npm i -g vercel

# 2. Enlaza el proyecto
vercel

# 3. Build automático en cada push a main
```

---

## Pendientes / TODOs

- [ ] Reemplazar imágenes placeholder de proyectos con capturas reales
- [ ] Añadir LinkedIn real a `social.ts`
- [ ] Actualizar `public/legal.html` y `public/privacy.html` con datos propios
- [ ] Crear avatar 3D personalizado (`.glb`) basado en `mi-avatar/01_front_main.png`
- [ ] Añadir og-image y twitter-image propias en `public/meta/`
- [ ] Desplegar en Vercel y actualizar `<link rel="canonical">` en `index.html`
