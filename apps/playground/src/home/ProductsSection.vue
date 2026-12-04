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
    textureDark: "https://heroui.com/img/textures/agents-night-3840.webp",
  },
  {
    id: "herospace",
    name: "HeroSpace",
    long: "Mail, calendar, support, tasks, and notes in one Mac app, with your agents working for you.",
    short: "Mail, calendar, and tasks in one Mac app.",
    cta: "Explore HeroSpace",
    href: officialLinks.heroSpace,
    external: true,
    textureLight: "https://heroui.com/img/textures/herospace-3840.webp",
    textureDark: "https://heroui.com/img/textures/herospace-night-3840.webp",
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
          :class="{ 'agents-scope': product.id === 'agents', 'herospace-scope': product.id === 'herospace' }"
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

                <!-- Expanded layer: the full composition, visible when the card is active. -->
                <span class="m-product-expanded">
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
                        <span class="m-scene-pro-player">
                          <span class="m-scene-pro-kicker">Music player</span>
                          <span class="m-scene-pro-panel">
                            <span class="m-scene-pro-now">
                              <img class="m-scene-pro-cover" src="https://heroui.com/img/scenes/album-3840.webp" alt="" loading="lazy" />
                              <span>
                                <strong>Demons</strong>
                                <small>Single By John Smith</small>
                                <span class="m-scene-pro-actions"><span>Pause</span><span>Save</span></span>
                              </span>
                            </span>
                            <span class="m-scene-pro-tracks">
                              <span><img src="https://heroui.com/img/scenes/small-album-1-3840.webp" alt="" loading="lazy" />Eyes closed</span>
                              <span><img src="https://heroui.com/img/scenes/small-album-2-3840.webp" alt="" loading="lazy" />Hymn for the weekend</span>
                              <span><img src="https://heroui.com/img/scenes/small-album-3-3840.webp" alt="" loading="lazy" />Something Just Like This</span>
                            </span>
                          </span>
                        </span>
                        <span class="m-scene-pro-chat">
                          <img class="m-show-light" src="https://heroui.com/img/scenes/chat-message-3840.webp" alt="" loading="lazy" />
                          <img class="m-show-dark" src="https://heroui.com/img/scenes/robot-chat-dark-3840.webp" alt="" loading="lazy" />
                        </span>
                      </span>
                    </template>

                    <template v-else-if="product.id === 'agents'">
                      <span class="m-scene-agents">
                        <span class="m-scene-agents-northstar">
                          <img class="m-show-light" src="https://heroui.com/img/scenes/northstar-3840.webp" alt="" loading="lazy" />
                          <img class="m-show-dark" src="https://heroui.com/img/scenes/northstar-dark-3840.webp" alt="" loading="lazy" />
                        </span>
                        <span class="m-scene-agents-card">
                          <span class="m-scene-agents-bar">New chat</span>
                          <span class="m-scene-agents-hero">
                            <strong>How can Banking Copilot help?</strong>
                            <small>Live answers with charts, metrics, and tables.</small>
                          </span>
                          <span class="m-scene-agents-prompts">
                            <span>Chart MRR growth over the last 12 months</span>
                            <span>Compare MRR, gross burn, and runway</span>
                            <span>Rank our top vendors over the last 7 days</span>
                          </span>
                          <span class="m-scene-agents-ask">Ask Banking Copilot…</span>
                        </span>
                      </span>
                    </template>

                    <template v-else>
                      <span class="m-scene-herospace">
                        <span class="m-scene-hs-wide">
                          <img class="m-show-light" src="https://heroui.com/img/scenes/herospace-up-next-3840.webp" alt="" loading="lazy" />
                          <img class="m-show-dark" src="https://heroui.com/img/scenes/herospace-up-next-dark-3840.webp" alt="" loading="lazy" />
                        </span>
                      </span>
                    </template>
                  </span>
                </span>

                <!-- Collapsed layer: a single device with a side gradient mask. -->
                <span class="m-product-collapsed">
                  <span class="m-product-collapsed-mask">
                    <template v-if="product.id === 'open-source'">
                      <span class="m-scene-card m-scene-card--calendar">
                        <img class="m-show-light" src="https://heroui.com/img/scenes/calendar-3840.webp" alt="" loading="lazy" />
                        <img class="m-show-dark" src="https://heroui.com/img/scenes/calendar-dark-3840.webp" alt="" loading="lazy" />
                      </span>
                    </template>

                    <template v-else-if="product.id === 'pro'">
                      <span class="m-scene-pro-player">
                        <span class="m-scene-pro-kicker">Music player</span>
                        <span class="m-scene-pro-panel">
                          <span class="m-scene-pro-now">
                            <img class="m-scene-pro-cover" src="https://heroui.com/img/scenes/album-3840.webp" alt="" loading="lazy" />
                            <span>
                              <strong>Demons</strong>
                              <small>Single By John Smith</small>
                              <span class="m-scene-pro-actions"><span>Pause</span><span>Save</span></span>
                            </span>
                          </span>
                          <span class="m-scene-pro-tracks">
                            <span><img src="https://heroui.com/img/scenes/small-album-1-3840.webp" alt="" loading="lazy" />Eyes closed</span>
                            <span><img src="https://heroui.com/img/scenes/small-album-2-3840.webp" alt="" loading="lazy" />Hymn for the weekend</span>
                            <span><img src="https://heroui.com/img/scenes/small-album-3-3840.webp" alt="" loading="lazy" />Something Just Like This</span>
                          </span>
                        </span>
                      </span>
                    </template>

                    <template v-else-if="product.id === 'agents'">
                      <span class="m-scene-agents-card">
                        <span class="m-scene-agents-bar">New chat</span>
                        <span class="m-scene-agents-hero">
                          <strong>How can Banking Copilot help?</strong>
                          <small>Live answers with charts, metrics, and tables.</small>
                        </span>
                        <span class="m-scene-agents-prompts">
                          <span>Chart MRR growth over the last 12 months</span>
                          <span>Compare MRR, gross burn, and runway</span>
                          <span>Rank our top vendors over the last 7 days</span>
                        </span>
                        <span class="m-scene-agents-ask">Ask Banking Copilot…</span>
                      </span>
                    </template>

                    <template v-else>
                      <span class="m-scene-hs-corner">
                        <img class="m-show-light" src="https://heroui.com/img/scenes/herospace-up-next-corner-3840.webp" alt="" loading="lazy" />
                        <img class="m-show-dark" src="https://heroui.com/img/scenes/herospace-up-next-corner-dark-3840.webp" alt="" loading="lazy" />
                      </span>
                    </template>
                  </span>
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
