<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Banner from "../../../components/Banner.vue";
import NotchSection from "../../../components/NotchSection.vue";
import { t } from "../../../i18n/utils/translate";

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref<HTMLElement | null>(null);
const lineRef    = ref<HTMLElement | null>(null);

const items = [
  {
    year: "2024",
    title: "Primera línea de código — DAW",
    subtitle: "IES · Granada",
    desc: "Comienzo del ciclo en Desarrollo de Aplicaciones Web directamente desde bachillerato. Primeros pasos con HTML, CSS, JavaScript, PHP y Java. De cero a construir proyectos funcionales en pocos meses.",
    tags: ["HTML/CSS", "JavaScript", "PHP", "Java"],
    side: "right",
  },
  {
    year: "2024 – 2025",
    title: "Formación DUAL · Beebit",
    subtitle: "Desarrollador Full Stack · 1º DAW",
    desc: "Incorporación al programa Dual de 1º DAW en Beebit. Implementación de componentes con HTML, CSS y TypeScript en proyectos reales en producción. Primer contacto con metodologías y ritmos profesionales.",
    tags: ["TypeScript", "HTML/CSS", "Dual", "Producción"],
    side: "left",
  },
  {
    year: "2025",
    title: "Primeros proyectos propios",
    subtitle: "Desarrollo personal",
    desc: "SaaS de gestión de pádel en PHP, sistema calicasas, Pokédex con React conectada a PokeAPI y scripts de automatización con Python. Consolidación del stack fuera del aula.",
    tags: ["PHP", "React", "Python", "MySQL"],
    side: "right",
  },
  {
    year: "2025 – 2026",
    title: "Prácticas en Balinot · DAW 2º",
    subtitle: "Full Stack Developer",
    desc: "Prácticas de 2º DAW en Balinot: desarrollo y mantenimiento de soluciones tecnológicas avanzadas. En paralelo, varios SaaS propios — peluquería, almacén, DRXP — ampliando el stack con TypeScript y arquitectura más limpia.",
    tags: ["Full Stack", "TypeScript", "SaaS", "Arquitectura limpia"],
    side: "left",
  },
  {
    year: "2026",
    title: "TFG: Comanda Digital + Portfolio",
    subtitle: "Proyecto Fin de Grado · Proyecto personal",
    desc: "TFG: PWA para restaurantes con gestión de pedidos en tiempo real, kanban de cocina, reservas y panel de administración completo. Stack: Symfony 8, React, Docker y MariaDB. En paralelo, portfolio 3D interactivo con Three.js, Vue 3 y GSAP.",
    tags: ["Symfony 8", "React", "Docker", "Vue 3", "Three.js"],
    side: "right",
    current: true,
  },
];

let ctx: gsap.Context | null = null;

onMounted(() => {
  if (!sectionRef.value || !lineRef.value) return;

  ctx = gsap.context(() => {
    // Header entrance
    gsap.fromTo(
      ".timeline-header",
      { y: 48, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.value,
          start: "top 78%",
        },
      },
    );

    // Line draws from top as you scroll
    gsap.fromTo(
      lineRef.value,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        transformOrigin: "top center",
        scrollTrigger: {
          trigger: ".timeline-track",
          start: "top 70%",
          end: "bottom 60%",
          scrub: 0.6,
        },
      },
    );

    // Each item slides in
    sectionRef.value!.querySelectorAll(".timeline-item").forEach((el) => {
      const isLeft = el.classList.contains("timeline-item-left");
      gsap.fromTo(
        el,
        { opacity: 0, x: isLeft ? 40 : -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
          },
        },
      );
    });

    // Dots pop in
    sectionRef.value!.querySelectorAll(".timeline-dot").forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.35,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        },
      );
    });
  }, sectionRef.value);
});

onUnmounted(() => {
  ctx?.revert();
});
</script>

<template>
  <section class="timeline-section" ref="sectionRef" id="timeline">
    <NotchSection class="timeline-notch-start" />

    <div class="grid">
      <div class="timeline-header">
        <Banner class="timeline-banner" :copy="t('trayectoria')" size="sm" animated />
        <h2 class="timeline-title">{{ t("experience") }}</h2>
      </div>
    </div>

    <div class="grid">
      <div class="timeline-track">
        <div class="timeline-line" ref="lineRef"></div>

        <div
          v-for="(item, i) in items"
          :key="i"
          :class="['timeline-item', `timeline-item-${item.side}`, { 'timeline-item-current': item.current }]"
        >
          <!-- Dot on the central line -->
          <div class="timeline-dot">
            <div class="timeline-dot-inner" />
          </div>

          <!-- Year badge -->
          <div class="timeline-year">{{ item.year }}</div>

          <!-- Content card -->
          <div class="timeline-card" :data-year="item.year">
            <div class="timeline-card-accent" v-if="item.current">
              <span>{{ t("current") }}</span>
            </div>
            <h3 class="timeline-card-title">{{ item.title }}</h3>
            <p class="timeline-card-subtitle">{{ item.subtitle }}</p>
            <p class="timeline-card-desc">{{ item.desc }}</p>
            <div class="timeline-card-tags">
              <span v-for="tag in item.tags" :key="tag" class="timeline-tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <NotchSection class="timeline-notch-end" />
  </section>
</template>

<style scoped lang="scss">
.timeline-section {
  position: relative;
  width: 100%;
  background-color: var(--color-beige-500);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xxl);
  padding: 96px var(--space-outer);

  @include mixins.mq("md") {
    padding: 144px var(--space-outer);
  }

  &-notch { // alias for both
    color: var(--color-beige-500);
    --icon-color: var(--color-beige-500);
  }
}

.timeline-notch-start {
  position: absolute;
  top: 0;
  left: 0;
  transform: translateY(-100%);
  color: var(--color-beige-500);
  --icon-color: var(--color-beige-500);
}

.timeline-notch-end {
  position: absolute;
  bottom: 0;
  left: 0;
  color: var(--color-beige-600);
  --icon-color: var(--color-beige-600);
}

.timeline-header {
  position: relative;
  padding-top: var(--space-md);
  grid-column: 1 / 13;

  @include mixins.mq("md") {
    grid-column: 1 / 10;
  }

  @include mixins.mq("lg") {
    grid-column: 3 / 8;
  }
}

.timeline-banner {
  position: absolute;
  top: 0;
  left: -8px;
  transform: translate(0, -20%) rotate(-4deg);

  @include mixins.mq("lg") {
    left: -16px;
    transform: translate(0, -20%) rotate(-6deg);
  }
}

.timeline-title {
  font-weight: 900;
  letter-spacing: 0.02em;
  font-size: var(--font-size-title-md);

  @include mixins.mq("sm") {
    font-size: var(--font-size-title-lg);
  }

  @include mixins.mq("xl") {
    font-size: var(--font-size-title-xl);
  }
}

/* ── Track ── */
.timeline-track {
  grid-column: 1 / 13;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0;

  @include mixins.mq("lg") {
    grid-column: 2 / 12;
  }
}

/* Central vertical line */
.timeline-line {
  position: absolute;
  left: 20px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(
    to bottom,
    var(--color-accent-400),
    var(--color-accent-500)
  );
  transform-origin: top center;

  @include mixins.mq("md") {
    left: 50%;
    transform: translateX(-50%);
    transform-origin: top center;
  }
}

/* ── Items ── */
.timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: var(--space-sm);
  padding-bottom: var(--space-xxl);

  @include mixins.mq("md") {
    grid-template-columns: 1fr 40px 1fr;
    gap: var(--space-lg);
    align-items: start;
  }

  // On desktop: left items → card on left, year+dot on right side of center
  &-left {
    @include mixins.mq("md") {
      .timeline-card { order: 1; text-align: right; }
      .timeline-dot  { order: 2; }
      .timeline-year { order: 3; text-align: left; }

      .timeline-card-tags { justify-content: flex-end; }
    }
  }

  // On desktop: right items → year+dot on left, card on right (default)
  &-right {
    @include mixins.mq("md") {
      .timeline-year { order: 1; text-align: right; }
      .timeline-dot  { order: 2; }
      .timeline-card { order: 3; }
    }
  }
}

/* ── Dot ── */
.timeline-dot {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 4px;
  position: relative;
  z-index: 1;

  @include mixins.mq("md") {
    padding-top: 6px;
  }

  &-inner {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background-color: var(--color-accent-400);
    border: 3px solid var(--color-beige-500);
    box-shadow: 0 0 0 2px var(--color-accent-400);
    flex-shrink: 0;
  }
}

.timeline-item-current .timeline-dot-inner {
  background-color: var(--color-accent-400);
  box-shadow: 0 0 0 2px var(--color-accent-400), 0 0 12px 2px var(--color-accent-300);
  animation: pulse 2s ease-in-out infinite;

  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 2px var(--color-accent-400), 0 0 8px 2px var(--color-accent-300); }
    50%       { box-shadow: 0 0 0 2px var(--color-accent-400), 0 0 16px 6px var(--color-accent-300); }
  }
}

/* ── Year ── */
.timeline-year {
  font-size: var(--font-size-title-xxs);
  font-weight: 900;
  color: var(--color-accent-400);
  letter-spacing: -0.02em;
  line-height: 1;
  padding-top: 2px;

  // On mobile: hidden (shown in card instead)
  display: none;

  @include mixins.mq("md") {
    display: block;
  }
}

/* ── Card ── */
.timeline-card {
  background-color: var(--color-beige-400);
  border-radius: var(--radius-lg);
  padding: var(--space-md) var(--space-lg);
  border: 1px solid var(--color-grayscale-500);
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);

  &-accent {
    position: absolute;
    top: var(--space-md);
    right: var(--space-md);

    span {
      font-size: var(--font-size-xxs);
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--color-white-400);
      background-color: var(--color-accent-400);
      padding: 3px 10px;
      border-radius: 100px;
    }
  }

  &-title {
    font-size: var(--font-size-lg);
    font-weight: 800;
    color: var(--color-text-400);
    padding-right: var(--space-xxl); // space for "current" badge
  }

  &-subtitle {
    font-size: var(--font-size-sm);
    color: var(--color-text-300);
    font-weight: 600;
  }

  // Mobile: show year inside card
  &::before {
    content: attr(data-year);
    font-size: var(--font-size-title-xxs);
    font-weight: 900;
    color: var(--color-accent-400);
    display: block;

    @include mixins.mq("md") {
      display: none;
    }
  }

  &-desc {
    font-size: var(--font-size-md);
    color: var(--color-text-300);
    line-height: var(--line-height-copy);
    margin-top: var(--space-xxs);
  }

  &-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs);
    margin-top: var(--space-xs);
  }
}

.timeline-tag {
  font-size: var(--font-size-xxs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-300);
  background-color: var(--color-grayscale-400);
  padding: 3px 10px;
  border-radius: 100px;
}
</style>
