<script setup lang="ts">
import Tag from "../../../components/Tag.vue";
import Button from "../../../components/Button.vue";
import { t } from "../../../i18n/utils/translate";
import Link from "../../../components/Link.vue";
import { projectId } from "../../../composables/useRouteObserver";
import { ref, watch, onMounted, computed } from "vue";
import { previews } from "../../../content/projects/previews";
import { locale } from "../../../i18n/store";

import type { ProjectContent, ProjectPreview } from "../../../content/types";

const { content, projectId: id } = defineProps<{
  content: ProjectContent;
  projectId: string;
}>();

const loadedPreviews = ref<ProjectPreview[] | null>(null);

const preview = computed(() => loadedPreviews.value?.find((p) => p.slug === id));

const loadPreviews = async () => {
  const module = await previews[locale.value as keyof typeof previews]();
  loadedPreviews.value = module.default;
};

watch(locale, loadPreviews);
onMounted(loadPreviews);

const animationKey = ref(0);

watch(projectId, () => {
  animationKey.value++;
});
</script>

<template>
  <div class="project-hero">
    <div class="project-hero-bg" v-if="preview?.thumbnail">
      <img :src="preview.thumbnail" :alt="content.title" class="project-hero-bg-img" />
    </div>
    <div class="project-hero-inner grid">
      <div class="project-hero-top">
        <div class="project-hero-title-wrapper">
          <h1 class="project-hero-title" :key="animationKey">
            {{ content.title }}
          </h1>
        </div>
        <div class="project-hero-meta" v-if="content.year || content.role">
          <span v-if="content.year">{{ content.year }}</span>
          <span class="project-hero-meta-sep" v-if="content.year && content.role" aria-hidden="true">·</span>
          <span v-if="content.role">{{ content.role }}</span>
        </div>
        <div class="project-hero-tags">
          <Tag v-for="tag in content.tags" :key="tag" :variant="tag" />
        </div>
      </div>
      <div class="project-hero-right">
        <p class="project-hero-description" v-html="content.description"></p>
        <div class="project-hero-buttons">
          <Link v-if="content.live" :href="content.live" external class="project-hero-button" data-cursor="arrow-external">
            <Button renderAs="div" variant="accent" class="children-unclickable" data-hoversound="hover">{{
              t("live-view")
            }}</Button>
          </Link>
          <Link
            v-if="content.source"
            :href="content.source"
            external
            class="project-hero-button"
            data-cursor="arrow-external"
          >
            <Button renderAs="div" variant="border" class="children-unclickable" data-hoversound="hover">{{
              t("source-code")
            }}</Button>
          </Link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.project-hero {
  position: relative;
  overflow: hidden;
  padding: 0 var(--space-outer);
  padding-bottom: 80px;
  padding-top: calc(var(--height-header) + 48px);
  min-height: 55vh;

  @include mixins.mq("md") {
    min-height: 70vh;
    padding-bottom: 100px;
  }

  &-bg {
    position: absolute;
    inset: 0;
    z-index: 0;

    &-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 25%;
      opacity: 0.45;
      mask-image: linear-gradient(
        to bottom,
        transparent 0%,
        black 18%,
        black 68%,
        transparent 100%
      );
      -webkit-mask-image: linear-gradient(
        to bottom,
        transparent 0%,
        black 18%,
        black 68%,
        transparent 100%
      );
    }
  }

  &-inner {
    position: relative;
    z-index: 1;
  }

  &-button {
    flex: 0;

    @include mixins.mq("md") {
      width: fit-content;
    }
  }

  &-buttons {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    margin-top: var(--space-md);

    @include mixins.mq("md") {
      gap: var(--space-md);
      margin-top: var(--space-sm);
    }
  }

  &-right {
    grid-row: 2;
    grid-column: 1 / 13;
    display: flex;
    flex-direction: column;

    @include mixins.mq("md") {
      grid-row: 1;
      grid-column: 6 / 13;
      justify-content: center;
    }

    @include mixins.mq("lg") {
      grid-column: 7 / 13;
    }

    @include mixins.mq("xl") {
      grid-column: 7 / 12;
    }
  }

  &-meta {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    margin-top: 6px;
    margin-bottom: var(--space-xs);
    font-size: var(--font-size-sm);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    opacity: 0.5;
    color: var(--color-text-400);

    &-sep {
      opacity: 0.6;
    }
  }

  &-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
  }

  &-title {
    font-size: var(--font-size-title-lg);
    color: var(--color-text-400);
    line-height: var(--line-height-title);
    transform: translateY(0%);
    animation: project-hero-title-visible 0.5s var(--ease-smooth);

    @include mixins.mq("md") {
      font-size: var(--font-size-title-xl);
    }

    @keyframes project-hero-title-visible {
      from {
        transform: translateY(100%);
      }
      to {
        transform: translateY(0);
      }
    }

    &-wrapper {
      overflow: hidden;
    }
  }

  &-description {
    color: var(--color-text-400);
    line-height: var(--line-height-copy);
  }

  &-top {
    display: flex;
    flex-direction: column;
    gap: 0;
    grid-row: 1;
    align-self: center;
    grid-column: 1 / 13;

    @include mixins.mq("md") {
      grid-column: 1 / 6;
    }

    @include mixins.mq("lg") {
      grid-column: 2 / 6;
    }
  }
}
</style>
