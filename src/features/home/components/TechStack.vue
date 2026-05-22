<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Banner from "../../../components/Banner.vue";
import NotchSection from "../../../components/NotchSection.vue";
import { t } from "../../../i18n/utils/translate";

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref<HTMLElement | null>(null);

const techGroups = [
  {
    label: "Backend",
    items: ["PHP", "Laravel", "Node.js", "Python", "REST APIs"],
  },
  {
    label: "Frontend",
    items: ["TypeScript", "Vue 3", "React", "Next.js", "HTML / CSS", "Three.js", "GSAP"],
  },
  {
    label: "Base de datos",
    items: ["MySQL", "PostgreSQL"],
  },
  {
    label: "Herramientas",
    items: ["Git", "Docker", "Vite", "Composer", "Linux"],
  },
];

let ctx: gsap.Context | null = null;

onMounted(() => {
  if (!sectionRef.value) return;

  ctx = gsap.context(() => {
    gsap.fromTo(
      ".tech-stack-header",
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

    gsap.fromTo(
      ".tech-group-label",
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".tech-groups-inner",
          start: "top 82%",
        },
      },
    );

    gsap.fromTo(
      ".tech-tag",
      { y: 22, opacity: 0, scale: 0.82 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.38,
        stagger: 0.038,
        ease: "back.out(1.6)",
        scrollTrigger: {
          trigger: ".tech-groups-inner",
          start: "top 78%",
        },
      },
    );
  }, sectionRef.value);
});

onUnmounted(() => {
  ctx?.revert();
});
</script>

<template>
  <section class="tech-stack" ref="sectionRef">
    <NotchSection class="tech-stack-notch-start" />
    <NotchSection class="tech-stack-notch-end" />

    <div class="grid">
      <div class="tech-stack-header">
        <Banner class="tech-stack-banner" :copy="t('stack')" size="sm" animated />
        <h2 class="tech-stack-title">{{ t("technologies") }}</h2>
      </div>
    </div>

    <div class="grid">
      <div class="tech-groups-inner">
        <div v-for="group in techGroups" :key="group.label" class="tech-group">
          <p class="tech-group-label">{{ group.label }}</p>
          <div class="tech-group-tags">
            <span v-for="item in group.items" :key="item" class="tech-tag">
              {{ item }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.tech-stack {
  position: relative;
  width: 100%;
  background-color: var(--color-beige-600);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xl);
  padding: 96px var(--space-outer);

  @include mixins.mq("md") {
    padding: 144px var(--space-outer);
    gap: var(--space-xxl);
  }

  &-notch-start {
    position: absolute;
    top: 0;
    left: 0;
    transform: translateY(-100%);
    color: var(--color-beige-600);
    --icon-color: var(--color-beige-600);
  }

  &-notch-end {
    position: absolute;
    bottom: 0;
    left: 0;
    color: var(--color-beige-700);
    --icon-color: var(--color-beige-700);
  }

  &-header {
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

  &-banner {
    position: absolute;
    top: 0;
    left: -8px;
    transform: translate(0, -20%) rotate(-4deg);

    @include mixins.mq("lg") {
      left: -16px;
      transform: translate(0, -20%) rotate(-6deg);
    }
  }

  &-title {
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
}

.tech-groups-inner {
  grid-column: 1 / 13;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-xl) var(--space-lg);

  @include mixins.mq("md") {
    grid-template-columns: repeat(4, 1fr);
  }

  @include mixins.mq("lg") {
    grid-column: 2 / 12;
  }
}

.tech-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);

  &-label {
    font-size: var(--font-size-xs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--color-text-300);
    padding-bottom: var(--space-xxs);
    border-bottom: 1px solid var(--color-beige-700);
  }

  &-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs);
  }
}

.tech-tag {
  display: inline-flex;
  align-items: center;
  padding: 5px 13px;
  border-radius: 100px;
  border: 1.5px solid var(--color-grayscale-500);
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-text-400);
  background-color: transparent;
  cursor: default;
  transition:
    background-color 0.18s ease-in-out,
    color 0.18s ease-in-out,
    border-color 0.18s ease-in-out,
    transform 0.15s ease-in-out;

  @include mixins.hover {
    &:hover {
      background-color: var(--color-accent-400);
      color: var(--color-white-400);
      border-color: var(--color-accent-400);
      transform: translateY(-2px);
    }
  }
}
</style>
