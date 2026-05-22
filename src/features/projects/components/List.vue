<script setup lang="ts">
import { computed } from "vue";

export interface Props {
  title?: string;
  items: string[];
  size?: "sm" | "md" | "lg";
}

const props = defineProps<Props>();

const classes = computed(() => {
  return ["list", `list-size-${props.size ?? "md"}`];
});
</script>

<template>
  <div :class="classes">
    <h3 v-if="props.title" class="list-title">{{ props.title }}</h3>
    <ul class="list-items">
      <li v-for="item in props.items" :key="item" class="list-item" v-html="item"></li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  max-width: 100%;
  grid-column: 1 / 13;

  &-size {
    &-sm {
      @include mixins.mq("md") {
        grid-column: 4 / 10;
      }

      @include mixins.mq("lg") {
        grid-column: 6 / 8;
      }
    }

    &-md {
      @include mixins.mq("md") {
        grid-column: 3 / 11;
      }

      @include mixins.mq("lg") {
        grid-column: 4 / 10;
      }
    }

    &-lg {
      @include mixins.mq("md") {
        grid-column: 3 / 11;
      }
    }
  }

  &-title {
    font-size: var(--font-size-title-sm);
    line-height: var(--line-height-md);
    padding-bottom: var(--space-sm);
    border-bottom: 2px solid var(--color-accent-400);
    display: inline-block;
  }

  &-items {
    list-style-type: none;
    padding-left: 0;
    display: flex;
    flex-direction: column;
  }

  &-item {
    padding: 12px 0;
    padding-left: 28px;
    position: relative;
    border-bottom: 1px solid rgba(128, 128, 128, 0.12);
    line-height: var(--line-height-copy);

    &::before {
      content: "—";
      position: absolute;
      left: 0;
      top: 12px;
      color: var(--color-accent-400);
      font-weight: 700;
      line-height: 1;
    }

    &:last-child {
      border-bottom: none;
    }
  }
}
</style>
