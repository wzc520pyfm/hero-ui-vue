<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { officialLinks, siteRoutes } from "../site-routes";
import CtaLink from "./CtaLink.vue";

type ProductId = "open-source" | "pro" | "agents" | "herospace";

interface Product {
  id: ProductId;
  name: string;
  long: string;
  short: string;
  cta: string;
  href: string;
  external: boolean;
  textureLight: string;
  textureDark: string;
  texturePosition?: string;
}

const products: Product[] = [
  {
    id: "open-source",
    name: "Hero UI Vue",
    long: "Free, accessible components for Vue, styled with official @heroui/styles. Change the theme once and the web components follow.",
    short: "Free components for Vue.",
    cta: "Browse components",
    href: siteRoutes.components,
    external: false,
    textureLight: "https://heroui.com/img/textures/blue-glass-3840.webp",
    textureDark: "https://heroui.com/img/textures/blue-glass-night-3840.webp",
  },
  {
    id: "pro",
    name: "HeroUI Pro",
    long: "Premium components, templates, and themes, with the AI tools and community to ship faster.",
    short: "Premium components, templates, themes, and more.",
    cta: "Explore HeroUI Pro",
    href: officialLinks.pro,
    external: true,
    textureLight: "https://heroui.com/img/textures/aurora-3840.webp",
    textureDark: "https://heroui.com/img/textures/aurora-dusk-3840.webp",
    texturePosition: "20%",
  },
  {
    id: "agents",
    name: "HeroUI Agents",
    long: "An embeddable agent that understands your product, takes action, and replies with generative UI.",
    short: "An embeddable agent that takes action inside your product.",
    cta: "Request access",
    href: officialLinks.agentsAccess,
    external: true,
    textureLight: "https://heroui.com/img/textures/lavender-3840.webp",
    textureDark: "https://heroui.com/img/textures/lavender-night-3840.webp",
  },
  {
    id: "herospace",
    name: "HeroSpace",
    long: "Mail, calendar, support, tasks, and notes in one Mac app, with your agents working for you.",
    short: "Mail, calendar, and tasks in one Mac app.",
    cta: "Explore HeroSpace",
    href: officialLinks.heroSpace,
    external: true,
    textureLight: "https://heroui.com/img/textures/warm-dusk-3840.webp",
    textureDark: "https://heroui.com/img/textures/night-sky-3840.webp",
  },
];

const active = ref(0);
const running = ref(true);
let timer: ReturnType<typeof setInterval> | undefined;

function select(index: number) {
  active.value = index;
}

function start() {
  stop();
  timer = setInterval(() => {
    if (!running.value) return;
    active.value = (active.value + 1) % products.length;
  }, 7000);
}

function stop() {
  if (timer) clearInterval(timer);
  timer = undefined;
}

function pause() {
  running.value = false;
}

function resume() {
  running.value = true;
}

onMounted(start);
onBeforeUnmount(stop);

const activeId = computed(() => products[active.value]?.id ?? "open-source");
</script>

<template>
  <section id="products" class="m-wrap m-section" aria-labelledby="products-heading">
    <div class="m-section-head">
      <div>
        <p class="m-kicker m-kicker--products">Products</p>
        <h2 class="m-statement" id="products-heading">
          <span class="m-statement-line">All you need to ship</span>
          <span class="m-statement-line m-statement-muted">beautiful interfaces.</span>
        </h2>
      </div>
      <p class="m-section-copy m-section-copy--products">
        Each product stands on its own. Start with free components, add Pro to ship faster, embed Agents to make your
        product AI-native, and run your day from HeroSpace.
      </p>
    </div>

    <div class="m-products" @mouseenter="pause" @mouseleave="resume" @focusin="pause" @focusout="resume">
      <ul class="m-products-list" :data-running="running ? 'true' : 'false'">
        <li
          v-for="(product, index) in products"
          :key="product.id"
          class="m-product"
          :data-active="active === index ? 'true' : 'false'"
        >
          <h3 class="m-product-heading">
            <button
              type="button"
              class="m-product-trigger"
              :aria-expanded="active === index ? 'true' : 'false'"
              :aria-controls="`${product.id}-panel-action`"
              @click="select(index)"
            >
              <span class="m-product-preview" aria-hidden="true">
                <img class="m-product-texture m-show-light" :src="product.textureLight" alt="" loading="lazy" :style="product.texturePosition ? { objectPosition: product.texturePosition } : undefined" />
                <img class="m-product-texture m-show-dark" :src="product.textureDark" alt="" loading="lazy" :style="product.texturePosition ? { objectPosition: product.texturePosition } : undefined" />

                <span class="m-product-scene" :data-scene="product.id">
                  <template v-if="product.id === 'open-source'">
                    <span class="m-scene-os">
                      <span class="m-scene-card m-scene-card--calendar">
                        <img class="m-show-light" src="https://heroui.com/img/scenes/calendar-3840.webp" alt="" loading="lazy" />
                        <img class="m-show-dark" src="https://heroui.com/img/scenes/calendar-dark-3840.webp" alt="" loading="lazy" />
                      </span>
                      <span class="m-scene-card m-scene-card--picker">
                        <img class="m-show-light" src="https://heroui.com/img/scenes/color-picker-3840.webp" alt="" loading="lazy" />
                        <img class="m-show-dark" src="https://heroui.com/img/scenes/color-picker-dark-3840.webp" alt="" loading="lazy" />
                      </span>
                    </span>
                  </template>

                  <template v-else-if="product.id === 'pro'">
                    <span class="m-scene-pro">
                      <span class="m-scene-pro-card m-scene-pro-card--chat">
                        <span class="m-scene-pro-label">Pro AI chat</span>
                        <span class="m-scene-pro-bubble">What’s the real benefit?</span>
                        <span class="m-scene-pro-copy">You stop rebuilding the same UI decisions over and over. HeroUI gives you a solid baseline so you can spend time on product, not polishing pixels.</span>
                      </span>
                      <span class="m-scene-pro-card m-scene-pro-card--music">
                        <span class="m-scene-pro-label">Music player</span>
                        <span class="m-scene-pro-music">
                          <img src="https://heroui.com/img/scenes/album-3840.webp" alt="" loading="lazy" />
                          <span>
                            <strong>Demons</strong>
                            <small>Single By John Smith</small>
                          </span>
                        </span>
                      </span>
                      <span class="m-scene-pro-badges">
                        <span class="m-scene-pro-badge"><strong>120+</strong><span>Web &amp; Native components</span></span>
                        <span class="m-scene-pro-badge"><strong>5</strong><span>App templates</span></span>
                        <span class="m-scene-pro-badge"><strong>3</strong><span>Premium themes</span></span>
                      </span>
                    </span>
                  </template>

                  <template v-else-if="product.id === 'agents'">
                    <span class="m-scene-agents">
                      <span class="m-scene-agents-card">
                        <span class="m-scene-agents-title">Operating balance</span>
                        <span class="m-scene-agents-value">$398K</span>
                        <span class="m-scene-agents-chart">
                          <svg viewBox="0 0 236 100" fill="none" aria-hidden="true">
                            <path d="M0 0H236M0 25H236M0 50H236M0 75H236M0 100H236" stroke="currentColor" stroke-opacity="0.12" />
                            <path d="M0 33.8C7.9 32.6 31.5 28.5 47.2 26.7C62.9 24.8 78.7 24.3 94.4 22.7C110.1 21.1 125.9 19.1 141.6 17.1C157.3 15 173.1 12.5 188.8 10.4C204.5 8.3 228.1 5.4 236 4.4L236 100L0 100Z" fill="currentColor" fill-opacity="0.08" />
                            <path d="M0 33.8C7.9 32.6 31.5 28.5 47.2 26.7C62.9 24.8 78.7 24.3 94.4 22.7C110.1 21.1 125.9 19.1 141.6 17.1C157.3 15 173.1 12.5 188.8 10.4C204.5 8.3 228.1 5.4 236 4.4" stroke="currentColor" stroke-width="1.5" />
                          </svg>
                        </span>
                        <span class="m-scene-agents-prompt">Ask Banking Copilot…</span>
                      </span>
                    </span>
                  </template>

                  <template v-else>
                    <span class="m-scene-herospace">
                      <img class="m-show-light" src="https://heroui.com/img/scenes/herospace-up-next-3840.webp" alt="" loading="lazy" />
                      <img class="m-show-dark" src="https://heroui.com/img/scenes/herospace-up-next-dark-3840.webp" alt="" loading="lazy" />
                    </span>
                  </template>
                </span>
              </span>

              <span class="progress-cycle__track m-product-track" aria-hidden="true">
                <span
                  :key="active === index ? `active-${index}-${active}` : `idle-${index}`"
                  class="progress-cycle__fill"
                  :data-active="active === index ? 'true' : 'false'"
                ></span>
              </span>
              <span class="m-product-name">{{ product.name }}</span>
            </button>
          </h3>

          <p class="m-product-copy">
            <span>{{ product.long }}</span>
            <span class="m-product-copy-short">{{ product.short }}</span>
          </p>

          <div
            :id="`${product.id}-panel-action`"
            class="m-product-action"
            :data-visible="active === index ? 'true' : 'false'"
          >
            <CtaLink
              :href="product.href"
              :external="product.external"
              variant="tertiary"
              class="m-product-cta"
            >
              {{ product.cta }}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16" aria-hidden="true">
                <path fill="currentColor" fill-rule="evenodd" d="M1.25 8A.75.75 0 0 1 2 7.25h10.19L9.47 4.53a.75.75 0 0 1 1.06-1.06l4 4a.75.75 0 0 1 0 1.06l-4 4a.75.75 0 1 1-1.06-1.06l2.72-2.72H2A.75.75 0 0 1 1.25 8" clip-rule="evenodd" />
              </svg>
            </CtaLink>
          </div>
        </li>
      </ul>
      <p class="m-products-note">HeroUI Pro, HeroUI Agents, and HeroSpace are official HeroUI products, not this Vue repo.</p>
    </div>
  </section>
</template>
