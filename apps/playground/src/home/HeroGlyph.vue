<script setup lang="ts">
import { useId } from "vue";

defineProps<{ name: string; fill: string }>();

const id = `glyph-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
</script>

<template>
  <svg
    aria-hidden="true"
    class="hero-slot__icon"
    focusable="false"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="1.5"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    :style="{ '--glyph-fill': fill, '--glyph-paint': `url(#${id})`, fill: `url(#${id})` }"
  >
    <defs>
      <linearGradient :id="id" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="color-mix(in oklab, var(--glyph-fill) 80%, white)" />
        <stop offset="1" stop-color="var(--glyph-fill)" />
      </linearGradient>
    </defs>

    <template v-if="name === 'atom'">
      <g fill="none" stroke-width="4.6">
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(0 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
      </g>
      <g fill="none" stroke-width="1.8" style="stroke: var(--glyph-paint)">
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(0 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
      </g>
      <circle cx="12" cy="12" r="2.4" />
    </template>

    <template v-else-if="name === 'vue'">
      <g transform="translate(2 3.34) scale(0.07641)">
        <path d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z" stroke="none" />
        <path
          d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z"
          stroke="none"
          style="fill: #35495e"
        />
        <!-- 19.631 × scale 0.07641 = 1.5, the same stroke as the other glyphs. -->
        <path
          d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z"
          fill="none"
          stroke-width="19.631"
        />
      </g>
    </template>

    <template v-else-if="name === 'bot'">
      <path d="M12 3v3" />
      <circle cx="12" cy="2.5" r="1.5" />
      <rect height="6" rx="1.5" width="4" x="1" y="10" />
      <rect height="6" rx="1.5" width="4" x="19" y="10" />
      <rect height="15" rx="4" width="16" x="4" y="6" />
      <g fill="currentColor" stroke="none">
        <circle cx="8.5" cy="12" r="1.5" />
        <circle cx="15.5" cy="12" r="1.5" />
      </g>
      <path d="M9 17h6" />
    </template>

    <template v-else-if="name === 'palette'">
      <path d="M12 2.5c-5.25 0-9.5 4.1-9.5 9.3 0 5.3 4.2 9.7 9.3 9.7 1.6 0 2.3-1 1.9-2.3l-.3-.9c-.4-1.3.5-2.6 1.9-2.6h2.2c2.4 0 4-1.8 4-4.3C21.5 6.3 17.3 2.5 12 2.5Z" />
      <g fill="currentColor" stroke="none">
        <circle cx="7.5" cy="12.5" r="1.5" />
        <circle cx="8.5" cy="8" r="1.5" />
        <circle cx="12.5" cy="6.5" r="1.5" />
        <circle cx="16.5" cy="8.5" r="1.5" />
      </g>
    </template>

    <template v-else-if="name === 'grid'">
      <rect height="8" rx="2" width="8" x="2.5" y="2.5" />
      <rect height="8" rx="2" width="8" x="13.5" y="2.5" />
      <rect height="8" rx="2" width="8" x="2.5" y="13.5" />
      <rect height="8" rx="2" width="8" x="13.5" y="13.5" />
    </template>

    <template v-else-if="name === 'rocket'">
      <g transform="translate(12 12) scale(1.1) translate(-11 -13) rotate(45 12 12)">
        <path d="M8.2 11.5 5 14.8V18l3.2-1.6ZM15.8 11.5l3.2 3.3V18l-3.2-1.6Z" />
        <path d="M10.3 17.5h3.4l-.6 2.6L12 21.5l-1.1-1.4Z" />
        <path d="M12 2c2.6 2 4 5 4 8.6v6.9H8v-6.9C8 7 9.4 4 12 2Z" />
        <circle cx="12" cy="9.5" fill="currentColor" r="1.9" stroke="none" />
      </g>
    </template>

    <template v-else-if="name === 'mark'">
      <g stroke-width="2.4" transform="translate(4.5 1.6) scale(0.63)">
        <path d="M0 8.22973V18.0896C0 18.5557 0.239547 18.9887 0.633655 19.2352L7.35585 23.4389C8.25167 23.9991 9.41193 23.3527 9.41193 22.2934V14.0053C9.41193 13.5285 9.66262 13.0871 10.0714 12.844L14.1719 10.4064V31.6481C14.1719 32.7039 15.3252 33.3509 16.2213 32.7979L23.1595 28.5156C23.5574 28.27 23.7998 27.8347 23.7998 27.3659V6.96774C23.7998 5.91715 22.6566 5.26934 21.7603 5.81202L14.1719 10.4064V1.35182C14.1719 0.304069 13.0342 -0.34416 12.1378 0.192813L0.65562 7.07073C0.249018 7.31429 0 7.7545 0 8.22973Z" />
      </g>
    </template>

    <template v-else-if="name === 'pen'">
      <path d="M14.5 3.5c1-1 2.6-1 3.6 0l2.4 2.4c1 1 1 2.6 0 3.6L9 21H3v-6Z" />
      <path d="m12.5 5.5 6 6M3 15l6 6" />
    </template>

    <template v-else-if="name === 'phone'">
      <rect height="20" rx="3.5" width="13" x="5.5" y="2" />
      <path d="M10.5 18.5h3" />
    </template>

    <template v-else-if="name === 'sparkles'">
      <path d="M10 3.5Q11.4 10.6 18.5 12 11.4 13.4 10 20.5 8.6 13.4 1.5 12 8.6 10.6 10 3.5Z" />
      <path d="M18.5 2Q19.1 4.9 22 5.5 19.1 6.1 18.5 9 17.9 6.1 15 5.5 17.9 4.9 18.5 2Z" />
    </template>

    <template v-else-if="name === 'brush'">
      <g fill="none" stroke-width="4.6">
        <path d="m5 2 5 5" />
      </g>
      <g fill="none" stroke-width="1.8" style="stroke: var(--glyph-paint)">
        <path d="m5 2 5 5" />
      </g>
      <path d="M19 11 11 3 2.4 11.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0Z" />
      <path d="M2.2 13h14.8" fill="none" />
      <path d="M20 15.5c.9 1.5 2 2.5 2 3.9a2 2 0 0 1-4 0c0-1.4 1.1-2.4 2-3.9Z" />
    </template>

    <template v-else-if="name === 'calendar'">
      <rect height="17" rx="3.5" width="18" x="3" y="4.5" />
      <path d="M3 10h18M8 2.5v4M16 2.5v4" />
    </template>

    <template v-else-if="name === 'chat'">
      <path d="M5.5 3h13A3.5 3.5 0 0 1 22 6.5v8a3.5 3.5 0 0 1-3.5 3.5H12l-5.5 4V18h-1A3.5 3.5 0 0 1 2 14.5v-8A3.5 3.5 0 0 1 5.5 3Z" />
    </template>

    <template v-else-if="name === 'toggle'">
      <rect height="13" rx="6.5" width="21" x="1.5" y="5.5" />
      <circle cx="16" cy="12" fill="currentColor" r="4" stroke="none" />
    </template>

    <template v-else-if="name === 'chatSpark'">
      <path d="M6 3.5h12A3.5 3.5 0 0 1 21.5 7v8a3.5 3.5 0 0 1-3.5 3.5H9L3 22v-7.5L2.5 7A3.5 3.5 0 0 1 6 3.5Z" />
      <path d="M12 6.5Q12.8 10.2 16.5 11 12.8 11.8 12 15.5 11.2 11.8 7.5 11 11.2 10.2 12 6.5Z" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'sliders'">
      <rect height="19" rx="1.5" width="3" x="3" y="2.5" />
      <rect height="19" rx="1.5" width="3" x="10.5" y="2.5" />
      <rect height="19" rx="1.5" width="3" x="18" y="2.5" />
      <rect height="5" rx="1.5" width="6" x="1.5" y="7" />
      <rect height="5" rx="1.5" width="6" x="9" y="13" />
      <rect height="5" rx="1.5" width="6" x="16.5" y="5" />
    </template>
  </svg>
</template>
