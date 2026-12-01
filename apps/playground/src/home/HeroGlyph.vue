<script setup lang="ts">
defineProps<{ name: string }>();
</script>

<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name === 'bot'">
      <rect x="5" y="7" width="14" height="12" rx="3" />
      <path d="M12 7V4M8 12h.01M16 12h.01M9 16h6" />
    </template>
    <template v-else-if="name === 'palette'">
      <path d="M12 3.5a8.5 8.5 0 0 0 0 17h1.2a2 2 0 0 0 1.5-3.3 2 2 0 0 1 1.6-3.2H17a5 5 0 0 0 5-5 8.5 8.5 0 0 0-10-5.5Z" />
      <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="8" r="1" fill="currentColor" stroke="none" />
    </template>
    <template v-else-if="name === 'grid'">
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </template>
    <template v-else-if="name === 'spark'">
      <path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" />
    </template>
    <template v-else-if="name === 'mark'">
      <path d="M7 5.5 4 7.2v6.2l3 1.8V9.2l2.2-1.2v8.8l2.4-1.5V7.4L7 5.5Z" />
    </template>
    <template v-else>
      <ellipse cx="12" cy="12" rx="8" ry="3.2" />
      <ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
    </template>
  </svg>
</template>
