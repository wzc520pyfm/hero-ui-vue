<script setup lang="ts">
import { computed } from "vue";
import { buttonVariants } from "@hero-ui-vue/vue";

const props = withDefaults(
  defineProps<{
    href: string;
    variant?: "primary" | "secondary" | "tertiary" | "ghost";
    external?: boolean;
  }>(),
  { variant: "primary", external: false },
);

const classes = computed(() => [
  buttonVariants({ variant: props.variant, size: "md" }),
  props.variant === "primary" ? "m-cta-primary" : props.variant === "secondary" ? "m-cta-secondary" : "",
]);
</script>

<template>
  <a
    :class="classes"
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noreferrer noopener' : undefined"
  >
    <slot />
  </a>
</template>
