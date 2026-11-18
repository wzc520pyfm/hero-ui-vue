<script setup lang="ts">
withDefaults(defineProps<{ type?: "info" | "idea" | "success" | "warning" | "error" | "warn" }>(), {
  type: "info",
});
</script>

<template>
  <!-- Official docs callout: soft card, colored icon, no border. -->
  <div class="docs-callout" :data-callout="type === 'warn' ? 'warning' : type">
    <span class="docs-callout__icon" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" fill-rule="evenodd">
        <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM8.75 7a.75.75 0 0 0-1.5 0v3.5a.75.75 0 0 0 1.5 0V7ZM8 4.25a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z" />
      </svg>
    </span>
    <div class="docs-callout__body">
      <slot />
    </div>
  </div>
</template>
