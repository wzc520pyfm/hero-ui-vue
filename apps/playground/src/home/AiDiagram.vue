<script setup lang="ts">
import { onMounted, onUnmounted, ref, useId, watch } from "vue";

const heroImage = "/images/mcp/heroui-ai.webp";
const openCodeLogo = "/images/tools/opencode-logo.svg";
const mcpMark = "/images/mcp/mcp-mark.png";

const root = ref<HTMLElement | null>(null);
const beams = ref<SVGSVGElement | null>(null);
const active = ref(false);
const grad = `beam-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

const paths = [
  { d: "M54.414 87.25C90.473 104.035 111.808 110.386 151.567 117.447", duration: "5s" },
  { d: "M75.004 47.967C97.567 78.753 114.836 93.348 151.898 115.631", duration: "6.5s" },
  { d: "M54.32 147.56C89.401 133.02 110.68 127.013 151.283 119.658", duration: "4.5s" },
  { d: "M75.049 187.398C99.412 155.484 116.194 141.564 151.167 122.517", duration: "5.5s" },
  { d: "M197.887 117.062 L254.887 117.063", duration: "4s" },
];

const desktopParticles = [
  { r: 1, size: 2, x: 234.887, y: 113.562 },
  { r: 1, size: 2, x: 234.887, y: 119.562 },
  { r: 1.5, size: 3, x: 240.887, y: 111.562 },
  { r: 1.5, size: 3, x: 240.887, y: 120.562 },
  { r: 1.5, size: 3, x: 248.367, y: 110 },
  { r: 1.5, size: 3, x: 248.367, y: 122 },
];

const mobileParticles = [
  { x: 186, y: 159 },
  { x: 179, y: 166 },
  { x: 171, y: 160 },
  { x: 161, y: 165 },
];

const desktopTools = [
  { mask: "/images/tools/claude-logo.svg", left: "728.3px", top: "41.3px" },
  { mask: "/images/tools/cursor-logo.svg", left: "771.5px", top: "149.3px" },
  { mask: "/images/tools/vscode-logo.svg", left: "771.5px", top: "257.3px" },
];

const mobileTools = [
  { mask: "/images/tools/claude-logo.svg", left: "23px" },
  { mask: "/images/tools/cursor-logo.svg", left: "103px" },
  { mask: "/images/tools/vscode-logo.svg", left: "183px" },
];

let observer: IntersectionObserver | null = null;

function reducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function syncBeams() {
  const svg = beams.value;
  if (!svg || typeof svg.pauseAnimations !== "function") return;
  if (active.value && !reducedMotion()) svg.unpauseAnimations?.();
  else svg.pauseAnimations();
}

watch(active, syncBeams);

onMounted(() => {
  syncBeams();
  const node = root.value;
  if (!node || typeof IntersectionObserver === "undefined") {
    active.value = true;
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      active.value = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.3);
    },
    { threshold: [0, 0.3, 1] },
  );
  observer.observe(node);
});

onUnmounted(() => observer?.disconnect());
</script>

<template>
  <div ref="root" class="mcp-diagram" aria-hidden="true" :data-active="active">
    <div class="mcp-diagram__dots"></div>
    <div class="mcp-diagram__fade"></div>

    <div class="mcp-stage mcp-stage--mobile">
      <svg class="mcp-stage__wires" height="404" width="350">
        <g fill="none" stroke="var(--border)" stroke-width="2">
          <path d="M175 136V196" />
          <path d="M175 268C175 300 55 290 55 326M175 268C175 300 135 300 135 326M175 268C175 300 215 300 215 326M175 268C175 300 295 290 295 326" stroke-linecap="round" />
        </g>
        <g transform="rotate(-90 175 163)">
          <rect
            v-for="(particle, index) in mobileParticles"
            :key="`${particle.x}-${particle.y}`"
            class="mcp-particle"
            fill="#3983ef"
            height="4.4"
            rx="2.2"
            width="4.4"
            :x="particle.x"
            :y="particle.y"
            :style="{ animationDelay: `${index * 0.3}s` }"
          />
        </g>
      </svg>
      <span class="mcp-mark mcp-mark--hero mcp-mark--mobile">
        <img alt="" width="96" height="96" :src="heroImage" />
      </span>
      <span class="mcp-node mcp-node--hub mcp-node--mobile">
        <span class="mcp-node__glyph mcp-node__glyph--hub" :style="{ '--mask': `url('${mcpMark}')` }"></span>
      </span>
      <span
        v-for="tool in mobileTools"
        :key="tool.mask"
        class="mcp-node mcp-node--mobile-tool"
        :style="{ left: tool.left }"
      >
        <span class="mcp-node__glyph" :style="{ '--mask': `url('${tool.mask}')` }"></span>
      </span>
      <span class="mcp-node mcp-node--mobile-tool" style="left: 263px">
        <img class="mcp-node__image" alt="" width="22" height="28" :src="openCodeLogo" />
      </span>
    </div>

    <div class="mcp-stage mcp-stage--desktop">
      <svg ref="beams" class="mcp-beams" viewBox="-8 0 342 240">
        <g transform="matrix(-1 0 0 1 326 0)">
          <defs>
            <linearGradient
              v-for="(path, index) in paths"
              :id="`${grad}-${index}`"
              :key="path.duration"
              gradientUnits="userSpaceOnUse"
              x1="376"
              x2="410"
              y1="0"
              y2="0"
            >
              <animate attributeName="x1" calcMode="spline" :dur="path.duration" keySplines="0.16 1 0.3 1" keyTimes="0; 1" repeatCount="indefinite" values="376; -34" />
              <animate attributeName="x2" calcMode="spline" :dur="path.duration" keySplines="0.16 1 0.3 1" keyTimes="0; 1" repeatCount="indefinite" values="410; 0" />
              <stop offset="0%" stop-color="#3983ef" stop-opacity="0" />
              <stop offset="5%" stop-color="#3983ef" />
              <stop offset="32.5%" stop-color="#69b6ea" />
              <stop offset="100%" stop-color="#69b6ea" stop-opacity="0" />
            </linearGradient>
          </defs>
          <g v-for="(path, index) in paths" :key="path.d">
            <path :d="path.d" fill="none" stroke="color-mix(in oklab, var(--foreground) 10%, transparent)" stroke-linecap="round" stroke-width="1.5" />
            <path class="mcp-beam" :d="path.d" fill="none" :stroke="`url(#${grad}-${index})`" stroke-linecap="round" stroke-width="1.5" />
          </g>
          <rect
            v-for="(particle, index) in desktopParticles"
            :key="`${particle.x}-${particle.y}`"
            class="mcp-particle"
            fill="#3983ef"
            :height="particle.size"
            :rx="particle.r"
            :width="particle.size"
            :x="particle.x"
            :y="particle.y"
            :style="{ animationDelay: `${index * 0.3}s` }"
          />
        </g>
      </svg>
      <span
        v-for="tool in desktopTools"
        :key="tool.mask"
        class="mcp-node mcp-node--desktop"
        :style="{ left: tool.left, top: tool.top }"
      >
        <span class="mcp-node__glyph mcp-node__glyph--desktop" :style="{ '--mask': `url('${tool.mask}')` }"></span>
      </span>
      <span class="mcp-node mcp-node--desktop" style="left: 728.3px; top: 365.3px">
        <img class="mcp-node__image mcp-node__image--desktop" alt="" width="29" height="36" :src="openCodeLogo" />
      </span>
      <span class="mcp-node mcp-node--desktop mcp-node--hub" style="left: 512.3px; top: 203.3px">
        <span class="mcp-node__glyph mcp-node__glyph--desktop-hub" :style="{ '--mask': `url('${mcpMark}')` }"></span>
      </span>
      <span class="mcp-mark mcp-mark--hero mcp-mark--desktop">
        <img alt="" width="116" height="116" :src="heroImage" />
      </span>
    </div>
  </div>
</template>
