<script setup lang="ts">
import { computed, ref } from "vue";
import {
  Avatar,
  Button,
  Chip,
  Separator,
} from "@hero-ui-vue/vue";
import {
  officialLinks,
  siteRoutes,
  vueCopyPrompt,
} from "../site-routes";
import AiDiagram from "./AiDiagram.vue";
import CtaLink from "./CtaLink.vue";

const copied = ref(false);
const accent = ref("default");
const font = ref("Inter");
const radius = ref("m");
const selectedMail = ref(0);

const glyphs = "o%x4<:P/tV>La(,CA;d,RB>T-b11V>UVx<b)S#kA$Q-UmS8~*VU2^u/R;T>0_K8PBn".repeat(6).split("");

const mail = [
  { from: "Carlos Iglesias", when: "10:21 AM", subject: "Launch recap + next steps", preview: "We agreed on the final launch date (Tuesday the 24th)", body: "Quick recap from this morning's launch review so we have it in writing. We agreed on the final launch date (Tuesday the 24th) and the three must-ship items: onboarding tour, billing update flow, and the new analytics dashboard." },
  { from: "Stripe", when: "Yesterday", subject: "Invoice INV-0241 is due tomorrow", preview: "Invoice INV-0241 for $2,450.00 is due on April 30", body: "Invoice INV-0241 for $2,450.00 is due on April 30." },
  { from: "Flights", when: "Apr 22", subject: "Flight itinerary: SFO → NRT", preview: "You're booked on flight FL-482 to Tokyo", body: "You're booked on flight FL-482 to Tokyo." },
  { from: "GitHub", when: "9:02 AM", subject: "Review requested on PR #242", preview: "Review requested on #242 — fix(theme): token fallbacks", body: "Review requested on #242 — fix(theme): token fallbacks." },
  { from: "Maya Okafor", when: "Mon", subject: "Design review: dashboard v3", preview: "Pinging ahead of Friday's review with the latest frames", body: "Pinging ahead of Friday's review with the latest frames." },
];

const openMail = computed(() => mail[selectedMail.value] ?? mail[0]);

async function copyPrompt() {
  try {
    await navigator.clipboard.writeText(vueCopyPrompt);
    copied.value = true;
    window.setTimeout(() => {
      copied.value = false;
    }, 1600);
  } catch {
    copied.value = false;
  }
}

</script>

<template>
  <section id="open-source" class="m-wrap m-section" aria-labelledby="open-source-heading">
    <div class="m-section-head">
      <div>
        <p class="m-kicker">HeroUI Vue</p>
        <h2 class="m-statement" id="open-source-heading">One look, <span>on the web.</span></h2>
      </div>
      <p class="m-section-copy">
        Free components for Vue, styled only with official @heroui/styles. Change the theme once and the web components follow. Native remains official HeroUI Native.
      </p>
    </div>
    <div class="m-frame" style="margin-top: 2rem">
      <div class="m-glyphs" aria-hidden="true">
        <span v-for="(glyph, index) in glyphs" :key="index">{{ glyph }}</span>
      </div>
      <div
        class="m-mail"
        :data-accent="accent"
        :style="{
          '--mail-font': font === 'Fraunces' ? 'Fraunces, serif' : font === 'DM Sans' ? 'DM Sans, sans-serif' : font === 'JetBrains Mono' ? 'JetBrains Mono, monospace' : 'Inter, sans-serif',
          '--mail-radius': radius === 'xs' ? '0.4rem' : radius === 's' ? '0.8rem' : radius === 'l' ? '1.8rem' : '1.25rem',
          '--accent': accent === 'sky' ? '#0ea5e9' : accent === 'lavender' ? '#8b5cf6' : accent === 'mint' ? '#10b981' : undefined,
        }"
      >
        <aside class="m-mail-side">
          <Avatar size="sm"><Avatar.Fallback>Y</Avatar.Fallback></Avatar>
          <p style="margin-top: 0.6rem; font-weight: 600">You</p>
          <p class="m-muted" style="font-size: 0.78rem">you@heroui.dev</p>
          <Separator style="margin: 0.8rem 0" />
          <button class="m-mail-folder is-active" type="button">Inbox <Chip size="sm" color="accent">4</Chip></button>
          <button class="m-mail-folder" type="button">Starred <span class="m-muted">2</span></button>
          <button class="m-mail-folder" type="button">Sent</button>
          <button class="m-mail-folder" type="button">Drafts</button>
        </aside>
        <div class="m-mail-list">
          <button
            v-for="(item, index) in mail"
            :key="item.subject"
            class="m-mail-row"
            :class="{ 'is-active': selectedMail === index }"
            type="button"
            @click="selectedMail = index"
          >
            <span>
              <strong>{{ item.from }}</strong>
              <small class="m-muted" style="display: block">{{ item.subject }}</small>
            </span>
            <small class="m-muted">{{ item.when }}</small>
          </button>
        </div>
        <article class="m-mail-read">
          <p class="m-muted">{{ openMail.from }}</p>
          <h3 style="margin-top: 0.35rem">{{ openMail.subject }}</h3>
          <p style="margin-top: 0.8rem; line-height: 1.5">{{ openMail.body }}</p>
          <div style="margin-top: 1rem">
            <Button size="sm" variant="secondary">Reply</Button>
          </div>
        </article>
      </div>
    </div>
    <div class="m-controls">
      <div class="m-control-group">
        <span>Accent</span>
        <div class="m-segment">
          <button v-for="name in ['default', 'sky', 'lavender', 'mint']" :key="name" type="button" :aria-pressed="accent === name" @click="accent = name">{{ name }}</button>
        </div>
      </div>
      <div class="m-control-group">
        <span>Font</span>
        <div class="m-segment">
          <button v-for="name in ['Inter', 'DM Sans', 'Fraunces', 'JetBrains Mono']" :key="name" type="button" :aria-pressed="font === name" @click="font = name">{{ name }}</button>
        </div>
      </div>
      <div class="m-control-group">
        <span>Radius</span>
        <div class="m-segment">
          <button v-for="name in ['xs', 's', 'm', 'l']" :key="name" type="button" :aria-pressed="radius === name" @click="radius = name">{{ name.toUpperCase() }}</button>
        </div>
      </div>
      <button class="m-chip" type="button" @click="copyPrompt">{{ copied ? "Copied" : "Copy prompt" }}</button>
    </div>
    <p class="m-chart-note">Paste into Cursor, Claude Code, or Codex to set up Hero UI Vue. The prompt names this Vue port and official @heroui/styles.</p>
    <div class="m-hero-actions" style="justify-content: flex-start">
      <CtaLink :href="siteRoutes.components">Browse components</CtaLink>
      <CtaLink :href="siteRoutes.playground" variant="secondary">Open playground</CtaLink>
      <CtaLink :href="officialLinks.nativeDocs" variant="tertiary" external>Official Native docs</CtaLink>
    </div>
  </section>

  <section id="ai" class="m-wrap m-section" aria-labelledby="ai-heading">
    <div class="m-ai-head">
      <p class="m-kicker">AI tooling</p>
      <h2 class="m-statement" id="ai-heading"><span>Supercharge your</span> <span>AI workflow.</span></h2>
      <p class="m-section-copy">Build faster with Skills and MCPs for this Vue port. Give your agents the components and official styles.</p>
    </div>
    <AiDiagram />
    <div class="m-hero-actions m-ai-actions">
      <CtaLink :href="siteRoutes.vueMcp">Connect MCP</CtaLink>
      <CtaLink :href="siteRoutes.vueSkills" variant="tertiary">Install skills</CtaLink>
    </div>
  </section>

  <section class="m-wrap m-section" aria-labelledby="close-heading">
    <div class="m-close">
      <h2 class="m-statement" id="close-heading">Ready for you <span>and your agents.</span></h2>
      <div class="m-close-actions">
        <CtaLink :href="siteRoutes.components">Browse components</CtaLink>
        <CtaLink :href="siteRoutes.playground" variant="secondary">Open playground</CtaLink>
      </div>
    </div>
  </section>
</template>
