<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { transitions } from "../../../animations";
import { t } from "../../../i18n/utils/translate";
import Social from "../../../components/Social.vue";
import emailjs from "@emailjs/browser";

const contactElement = ref<HTMLElement | null>(null);

const form = ref({ name: "", email: "", message: "" });
const status = ref<"idle" | "sending" | "success" | "error">("idle");
const errors = ref<{ name?: string; email?: string; message?: string }>({});
const isCoolingDown = ref(false);

let cooldownTimer: ReturnType<typeof setTimeout> | null = null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOLDOWN_MS = 15_000;

const validate = (): boolean => {
  const e: typeof errors.value = {};
  if (!form.value.name.trim()) e.name = t("form-validation-name");
  if (!EMAIL_RE.test(form.value.email.trim())) e.email = t("form-validation-email");
  if (!form.value.message.trim()) e.message = t("form-validation-message");
  errors.value = e;
  return Object.keys(e).length === 0;
};

const sendEmail = async () => {
  if (status.value === "sending" || status.value === "success" || isCoolingDown.value) return;
  if (!validate()) return;

  status.value = "sending";
  errors.value = {};

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.value.name.trim(),
        from_email: form.value.email.trim(),
        message: form.value.message.trim(),
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    );
    status.value = "success";
    form.value = { name: "", email: "", message: "" };
  } catch {
    status.value = "error";
    isCoolingDown.value = true;
    cooldownTimer = setTimeout(() => {
      status.value = "idle";
      isCoolingDown.value = false;
    }, COOLDOWN_MS);
  }
};

onMounted(() => {
  if (contactElement.value) {
    transitions.contact.setup(contactElement.value);
  }
});

onUnmounted(() => {
  if (cooldownTimer) clearTimeout(cooldownTimer);
  transitions.contact.destroy();
});
</script>

<template>
  <div class="contact grid" ref="contactElement">
    <div class="contact-content">
      <h2 class="contact-title" v-html="t('lets-work-together')"></h2>
      <p class="contact-subtitle">{{ t("contact-subtitle") }}</p>

      <form class="contact-form" @submit.prevent="sendEmail" novalidate>
        <div class="contact-form-row">
          <div class="contact-field">
            <input
              v-model="form.name"
              class="contact-input"
              :class="{ 'contact-input-error': errors.name }"
              type="text"
              :placeholder="t('form-name')"
              :disabled="status === 'sending' || status === 'success'"
              @input="errors.name = undefined"
            />
            <span v-if="errors.name" class="contact-field-error">{{ errors.name }}</span>
          </div>
          <div class="contact-field">
            <input
              v-model="form.email"
              class="contact-input"
              :class="{ 'contact-input-error': errors.email }"
              type="email"
              :placeholder="t('form-email')"
              :disabled="status === 'sending' || status === 'success'"
              @input="errors.email = undefined"
            />
            <span v-if="errors.email" class="contact-field-error">{{ errors.email }}</span>
          </div>
        </div>
        <div class="contact-field">
          <textarea
            v-model="form.message"
            class="contact-input contact-textarea"
            :class="{ 'contact-input-error': errors.message }"
            :placeholder="t('form-message')"
            rows="4"
            :disabled="status === 'sending' || status === 'success'"
            @input="errors.message = undefined"
          ></textarea>
          <span v-if="errors.message" class="contact-field-error">{{ errors.message }}</span>
        </div>
        <div class="contact-form-footer">
          <button
            type="submit"
            class="contact-send"
            :class="{ 'contact-send-loading': status === 'sending', 'contact-send-done': status === 'success' }"
            :disabled="status === 'sending' || status === 'success' || isCoolingDown"
          >
            <span v-if="status === 'idle' || status === 'error'">{{ t("form-send") }}</span>
            <span v-else-if="status === 'sending'">{{ t("form-sending") }}</span>
            <span v-else>{{ t("form-success").split("!")[0] + "!" }}</span>
          </button>
          <p v-if="status === 'success'" class="contact-feedback contact-feedback-ok">
            {{ t("form-success") }}
          </p>
          <p v-if="status === 'error'" class="contact-feedback contact-feedback-err">
            {{ isCoolingDown ? t("form-cooldown") : t("form-error") }}
          </p>
        </div>
      </form>

      <div class="contact-bottom">
        <Social variant="background" />
        <a
          href="/Ruben_Corral_CV.pdf"
          download
          class="contact-cv"
          data-hoversound="hover"
        >
          {{ t("download-cv") }}
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.contact {
  width: 100%;
  max-width: calc(var(--svw) * 100);
  overflow: hidden;
  min-height: calc(var(--lvh) * 100);
  padding: var(--space-outer);
  padding-top: var(--space-lg);

  @include mixins.mq("md") {
    padding-top: var(--space-xxl);
  }

  &-content {
    position: relative;
    padding-top: var(--space-md);
    grid-column: 1 / 13;
    display: flex;
    flex-direction: column;
    gap: var(--space-md);

    @include mixins.mq("sm") {
      grid-column: 1 / 8;
    }

    @include mixins.mq("md") {
      gap: var(--space-lg);
      grid-column: 1 / 6;
      padding-top: var(--space-lg);
    }

    @include mixins.mq("lg") {
      grid-column: 2 / 6;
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

  &-subtitle {
    font-size: var(--font-size-lg);
    color: var(--color-text-300);
    font-weight: 400;
    margin-top: calc(var(--space-md) * -0.5);

    @include mixins.mq("md") {
      font-size: var(--font-size-xl);
      margin-top: calc(var(--space-xl) * -0.5);
    }
  }

  &-form {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);

    &-row {
      display: flex;
      gap: var(--space-sm);
      flex-direction: column;
    }

    &-footer {
      display: flex;
      align-items: center;
      gap: var(--space-md);
      flex-wrap: wrap;
    }
  }

  &-field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 100%;

    &-error {
      font-size: var(--font-size-xs, 11px);
      font-weight: 600;
      color: #e05252;
      padding-left: 4px;
    }
  }

  &-input {
    width: 100%;
    background-color: var(--color-beige-500);
    border: 1.5px solid var(--color-grayscale-500);
    border-radius: var(--radius-md);
    padding: var(--space-sm) var(--space-md);
    font-size: var(--font-size-md);
    font-family: inherit;
    color: var(--color-text-400);
    outline: none;
    transition:
      border-color 0.18s ease,
      background-color 0.18s ease;
    resize: none;
    appearance: none;

    &::placeholder {
      color: var(--color-text-200);
    }

    &:focus {
      border-color: var(--color-accent-400);
      background-color: var(--color-beige-400);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &-error {
      border-color: #e05252;
    }
  }

  &-textarea {
    min-height: 110px;
    line-height: var(--line-height-copy);
  }

  &-send {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: var(--space-sm) var(--space-xl);
    background-color: var(--color-accent-400);
    color: var(--color-white-400);
    border: none;
    border-radius: 100px;
    font-size: var(--font-size-md);
    font-family: inherit;
    font-weight: 700;
    letter-spacing: 0.04em;
    cursor: pointer;
    transition:
      background-color 0.18s ease,
      opacity 0.18s ease,
      transform 0.15s ease;
    white-space: nowrap;

    @include mixins.hover {
      &:hover:not(:disabled) {
        background-color: var(--color-accent-500);
        transform: translateY(-2px);
      }
    }

    &:disabled {
      cursor: not-allowed;
    }

    &-loading {
      opacity: 0.7;
    }

    &-done {
      background-color: var(--color-accent-500);
    }
  }

  &-feedback {
    font-size: var(--font-size-sm);
    font-weight: 600;

    &-ok {
      color: var(--color-accent-400);
    }

    &-err {
      color: #e05252;
    }
  }

  &-bottom {
    display: flex;
    align-items: center;
    gap: var(--space-md);
    flex-wrap: wrap;
  }

  &-cv {
    display: inline-flex;
    align-items: center;
    gap: var(--space-xs);
    padding: var(--space-xs) var(--space-md);
    border: 1.5px solid var(--color-grayscale-500);
    border-radius: 100px;
    font-size: var(--font-size-sm);
    font-weight: 700;
    color: var(--color-text-400);
    text-decoration: none;
    letter-spacing: 0.04em;
    transition:
      border-color 0.18s ease,
      color 0.18s ease,
      transform 0.15s ease;

    @include mixins.hover {
      &:hover {
        border-color: var(--color-accent-400);
        color: var(--color-accent-400);
        transform: translateY(-2px);
      }
    }
  }
}
</style>
