<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { Avatar, Button, Chip, Separator } from "@hero-ui-vue/vue";
import { officialLinks, siteRoutes, vueCopyPrompt } from "../site-routes";
import CtaLink from "./CtaLink.vue";
import { DEFAULT_RADIUS, RADIUS_VALUES, generateTheme } from "./theme";

const copied = ref(false);
const ACCENT_LIGHTNESS = 0.6204;
const ACCENT_CHROMA = 0.195;
const hue = ref(253.83);
const base = ref(0);
const font = ref("Inter");
const radius = ref("M");
const template = ref("default");
const selectedMail = ref(0);

interface TemplatePreset {
  hue: number;
  base: number;
}

const templatePresets: Record<string, TemplatePreset> = {
  default: { hue: 253.83, base: 0 },
  sky: { hue: 199, base: 0 },
  lavender: { hue: 258, base: 0 },
  mint: { hue: 160, base: 0 },
};

const accentHueStops = Array.from({ length: 13 }, (_, index) => `oklch(${ACCENT_LIGHTNESS} ${ACCENT_CHROMA} ${index * 30})`);

watch(template, (value) => {
  const preset = templatePresets[value] ?? templatePresets.default;
  hue.value = preset.hue;
  base.value = preset.base;
});

const glyphText = `o   %   x   4   <   :   P   /   t   V   >   L   a   (   ,   C   A   ;   d   ,   R   B   >   T   -   b   1   1   V   >   U   V   x   <   b   )   S   #   k   A   $   Q   -   U
m   S   8   ~   *   V   U   2   ^   u   /   R   ;   T   >   0   _   K   8   P   B   n   G   V   F   t   l   e   ~   e   .   U   l   O   K   q   E   j   Y   :   -   M   A   ?
q   %   J   A   )   6   :   S   U   n   q   9   r   X   K   V   F   ;   ,   h   H   6   ;   >   m   3   U   8   E   j   w   6   r   [   G   s   ?   Z   +   K   >   a   j   =
e   x   x   K   .   ?   E   y   R   i   #   C   R   i   A   s   8   v   c   %   .   !   %   c   5   c   }   J   W   ~   g   j   {   $   A   P   u   Z   T   n   =   9   M   0
4   7   <   F   8   S   x   x   y   x   *   I   2   y   >   ^   ;   _   D   &   +   q   X   <   *   {   T   %   P   /   t   Z   ]   :   _   Z   v   %   2   f   r   Y   t   H`;

interface MailItem {
  from: string;
  when: string;
  subject: string;
  preview: string;
  body: string;
  avatar?: string;
  unread?: boolean;
}

const mail: MailItem[] = [
  { from: "Carlos Iglesias", when: "10:21 AM", subject: "Launch recap + next steps", preview: "We agreed on the final launch date (Tuesday the 24th)", body: "Quick recap from this morning's launch review so we have it in writing.\n\nWe agreed on the final launch date (Tuesday the 24th) and the three must-ship items: onboarding tour, billing update flow, and the new analytics dashboard.\n\nParker and I will co-own the go/no-go checklist. Can you sync with me and Maya tomorrow at 10:30?", avatar: "https://heroui.com/img/avatars/green-64.webp", unread: true },
  { from: "Stripe", when: "Yesterday", subject: "Invoice INV-0241 is due tomorrow", preview: "Invoice INV-0241 for $2,450.00 is due on April 30", body: "Invoice INV-0241 for $2,450.00 is due on April 30.", avatar: "https://heroui.com/img/avatars/orange-64.webp", unread: true },
  { from: "Flights", when: "Apr 22", subject: "Flight itinerary: SFO → NRT", preview: "You're booked on flight FL-482 to Tokyo", body: "You're booked on flight FL-482 to Tokyo.", avatar: "https://heroui.com/img/avatars/violet-64.webp" },
  { from: "GitHub", when: "9:02 AM", subject: "Review requested on PR #242", preview: "Review requested on #242 - fix(theme): token fallbacks", body: "Review requested on #242 - fix(theme): token fallbacks.", unread: true },
  { from: "Maya Okafor", when: "Mon", subject: "Design review: dashboard v3", preview: "Pinging ahead of Friday's review with the latest frames", body: "Pinging ahead of Friday's review with the latest frames.", avatar: "https://heroui.com/img/avatars/green-64.webp" },
  { from: "Amelia from Linear", when: "Mon", subject: "Your weekly summary", preview: "8 issues closed, 3 blocked issues need attention", body: "8 issues closed, 3 blocked issues need attention.", avatar: "https://heroui.com/img/avatars/green-64.webp" },
  { from: "Ravi Anand", when: "Sun", subject: "Dinner plans for Saturday?", preview: "Are we still on for dinner on Saturday night?", body: "Are we still on for dinner on Saturday night?", avatar: "https://heroui.com/img/avatars/violet-64.webp" },
  { from: "Parker Wren", when: "Fri", subject: "1:1 notes - Q2 growth plan", preview: "Growth plan notes: define H1 goals and owners", body: "Growth plan notes: define H1 goals and owners.", avatar: "https://heroui.com/img/avatars/violet-64.webp" },
  { from: "Stripe", when: "Apr 18", subject: "$2,450 was deposited to your account", preview: "A transfer of $2,450.00 landed in your account", body: "A transfer of $2,450.00 landed in your account.", avatar: "https://heroui.com/img/avatars/orange-64.webp" },
  { from: "Emma Park", when: "Apr 15", subject: "Conference CFP deadline reminder", preview: "Friendly reminder: the CFP for Summit closes Friday", body: "Friendly reminder: the CFP for Summit closes Friday." },
];

const openMail = computed(() => mail[selectedMail.value] ?? mail[0]);
const accentColor = computed(() => `oklch(${ACCENT_LIGHTNESS} ${ACCENT_CHROMA} ${hue.value})`);
const accentTrack = computed(() => `linear-gradient(to right, ${accentHueStops.join(", ")})`);
const accentThumbPercent = computed(() => `${(hue.value / 360) * 100}%`);
const baseChroma = computed(() => (base.value / 100) * 0.02);
const baseTrack = computed(
  () => `linear-gradient(to right, oklch(0.7 0 ${hue.value}), oklch(0.7 0.02 ${hue.value}))`,
);
const baseThumbColor = computed(() => `oklch(0.7 ${baseChroma.value} ${hue.value})`);
const baseThumbPercent = computed(() => `${base.value}%`);
const fontValue = computed(() => {
  if (font.value === "Fraunces") return "Fraunces, serif";
  if (font.value === "DM Sans") return "DM Sans, sans-serif";
  if (font.value === "JetBrains Mono") return "JetBrains Mono, monospace";
  if (font.value === "Geist") return "Geist, sans-serif";
  return "Inter, sans-serif";
});
const radiusVar = computed(() => RADIUS_VALUES[radius.value] ?? DEFAULT_RADIUS);

// Whether the site is in dark mode. The preview follows the site theme
// (html.dark / data-theme) and has no separate preview toggle, so the light
// or dark neutral table is picked accordingly and recomputed when it toggles.
const isDark = ref(document.documentElement.classList.contains("dark"));

let themeObserver: MutationObserver | null = null;
onMounted(() => {
  themeObserver = new MutationObserver(() => {
    isDark.value = document.documentElement.classList.contains("dark");
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
});
onBeforeUnmount(() => {
  themeObserver?.disconnect();
  themeObserver = null;
});

// Full official theme variable set, applied to the whole display area
// (desktop mail window + phone preview) so both follow Accent / Base / Radius.
const themeStyle = computed(() => ({
  "--os-font": fontValue.value,
  ...generateTheme({
    hue: hue.value,
    chroma: ACCENT_CHROMA,
    lightness: ACCENT_LIGHTNESS,
    base: baseChroma.value,
    radius: radiusVar.value,
    dark: isDark.value,
  }),
}));
const themeBuilderHref = computed(() => {
  const fontSlug = font.value.toLowerCase().replace(/ /g, "-");
  const radiusSlug = (
    { "–": "none", XS: "extra-small", S: "small", M: "medium", L: "large" } as Record<string, string>
  )[radius.value] ?? "medium";
  const baseParam = base.value === 0 ? "0" : String(Number((base.value / 100).toFixed(3)));
  const formRadius = (
    {
      "extra-small": "small",
      large: "extra-large",
      medium: "large",
      none: "none",
      small: "medium",
    } as Record<string, string>
  )[radiusSlug] ?? "large";
  const params = new URLSearchParams({
    base: baseParam,
    chroma: "0.195",
    fontFamily: fontSlug,
    formRadius,
    hue: hue.value.toFixed(2),
    lightness: "0.6204",
    radius: radiusSlug,
    template: "mail",
  });
  return `${officialLinks.themes}?${params.toString()}`;
});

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
        <p class="m-kicker m-kicker--os">
          <span class="m-kicker-icons" aria-hidden="true">
            <svg class="m-kicker-icon" viewBox="0 0 24 24"><defs><linearGradient id="os-web-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#519FFB"/><stop offset="1" stop-color="#0485F7"/></linearGradient></defs><ellipse cx="12" cy="12" fill="none" rx="9" ry="3.6" stroke="url(#os-web-fill)" stroke-width="1.8"/><ellipse cx="12" cy="12" fill="none" rx="9" ry="3.6" stroke="url(#os-web-fill)" stroke-width="1.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" fill="none" rx="9" ry="3.6" stroke="url(#os-web-fill)" stroke-width="1.8" transform="rotate(120 12 12)"/><circle cx="12" cy="12" fill="url(#os-web-fill)" r="2.2"/></svg>
            <svg class="m-kicker-icon" viewBox="0 0 24 24"><defs><linearGradient id="os-phone-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#905DD6"/><stop offset="1" stop-color="#7828C8"/></linearGradient></defs><rect fill="url(#os-phone-fill)" height="20" rx="3.5" width="13" x="5.5" y="2"/><path stroke="#FFF" stroke-linecap="round" d="M10.5 18.5h3" fill="none" stroke-width="1.25"/></svg>
          </span>
          HeroUI Open Source
        </p>
        <h2 class="m-statement" id="open-source-heading">
          <span class="m-statement-line">One look,</span>
          <span class="m-statement-line m-statement-muted">on the web.</span>
        </h2>
      </div>
      <p class="m-section-copy">
        Free components for Vue, styled with official @heroui/styles. Change the theme once and the web components follow.
        Native stays on
        <a :href="officialLinks.nativeDocs" target="_blank" rel="noreferrer noopener">official HeroUI Native</a>.
      </p>
    </div>

    <div class="m-os-frame">
      <img class="m-os-texture m-show-light" src="https://heroui.com/img/textures/lavender-3840.webp" alt="" loading="lazy" />
      <img class="m-os-texture m-show-dark" src="https://heroui.com/img/textures/lavender-night-3840.webp" alt="" loading="lazy" />
      <div class="m-os-glyphs" aria-hidden="true">{{ glyphText }}</div>

      <div class="m-os-stage" :style="themeStyle">
        <div class="m-os-desktop">
          <div class="m-os-window">
            <div class="m-os-window-chrome" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="m-os-window-body">
              <aside class="m-os-sidebar">
                <div class="m-os-user">
                  <img src="https://heroui.com/img/avatars/orange-64.webp" alt="" width="26" height="26" loading="lazy" />
                  <div><strong>You</strong><small>you@heroui.dev</small></div>
                </div>
                <button class="m-os-folder is-active" type="button"><span>Inbox</span><Chip size="sm" color="accent">4</Chip></button>
                <button class="m-os-folder" type="button"><span>Starred</span><small>2</small></button>
                <button class="m-os-folder" type="button"><span>Sent</span></button>
                <button class="m-os-folder" type="button"><span>Drafts</span></button>
                <button class="m-os-folder" type="button"><span>Archive</span></button>
                <p class="m-os-labels">Labels</p>
                <div class="m-os-label"><span class="m-os-dot" style="--dot:var(--accent)"></span>Work</div>
                <div class="m-os-label"><span class="m-os-dot" style="--dot:var(--warning)"></span>Billing</div>
                <div class="m-os-label"><span class="m-os-dot" style="--dot:var(--success)"></span>Travel</div>
                <Button size="sm" color="accent" fullWidth class="m-os-new">New email</Button>
              </aside>

              <div class="m-os-list">
                <div class="m-os-search">Search...</div>
                <button
                  v-for="(item, index) in mail"
                  :key="item.subject + index"
                  type="button"
                  class="m-os-mail-row"
                  :class="{ 'is-active': selectedMail === index }"
                  @click="selectedMail = index"
                >
                  <img v-if="item.avatar" :src="item.avatar" alt="" width="24" height="24" loading="lazy" />
                  <span v-else class="m-os-gh" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M12 2.5a10 10 0 0 0-10 10c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34C5.68 17.31 5.03 17 5.03 17c-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85v2.74c0 .27.16.59.67.5 3.97-1.34 6.83-5.08 6.83-9.5a10 10 0 0 0-10-10Z"/></svg>
                  </span>
                  <span class="m-os-mail-copy">
                    <span class="m-os-mail-head"><strong>{{ item.from }}</strong><small :class="{ 'is-unread': item.unread }">{{ item.when }}</small></span>
                    <span class="m-os-mail-subject">{{ item.subject }}</span>
                    <span class="m-os-mail-preview">{{ item.preview }}</span>
                  </span>
                </button>
              </div>

              <article class="m-os-detail">
                <div class="m-os-toolbar" aria-hidden="true">
                  <span class="m-os-tool">
                    <svg viewBox="0 0 16 16" width="11" height="11"><path fill="currentColor" fill-rule="evenodd" d="M3.47 3.47a.75.75 0 0 1 1.06 0L8 6.94l3.47-3.47a.75.75 0 1 1 1.06 1.06L9.06 8l3.47 3.47a.75.75 0 1 1-1.06 1.06L8 9.06l-3.47 3.47a.75.75 0 0 1-1.06-1.06L6.94 8 3.47 4.53a.75.75 0 0 1 0-1.06" clip-rule="evenodd"/></svg>
                  </span>
                  <svg viewBox="0 0 16 16" width="14" height="14"><path fill="currentColor" fill-rule="evenodd" d="M9 2H7a.5.5 0 0 0-.5.5V3h3v-.5A.5.5 0 0 0 9 2m2 1v-.5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2V3H2.251a.75.75 0 0 0 0 1.5h.312l.317 7.625A3 3 0 0 0 5.878 15h4.245a3 3 0 0 0 2.997-2.875l.318-7.625h.312a.75.75 0 0 0 0-1.5zm.936 1.5H4.064l.315 7.562A1.5 1.5 0 0 0 5.878 13.5h4.245a1.5 1.5 0 0 0 1.498-1.438z" clip-rule="evenodd"/></svg>
                  <svg viewBox="0 0 16 16" width="14" height="14"><path fill="currentColor" fill-rule="evenodd" d="M2.5 8h11v3a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 11zm11-1.5-1.85-2.78a.5.5 0 0 0-.42-.22H5.07a.5.5 0 0 0-.42.22L2.8 6.5zM15 7.4V11a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V7.4a3 3 0 0 1 .5-1.66l1.9-2.85A2 2 0 0 1 5.07 2h5.86a2 2 0 0 1 1.66.89l1.9 2.85A3 3 0 0 1 15 7.4" clip-rule="evenodd"/></svg>
                  <svg class="is-star" viewBox="0 0 16 16" width="14" height="14"><path fill="currentColor" d="M6.89.77C7.29-.23 8.71-.23 9.11.77l1.48 3.67 3.94.27c1.08.07 1.52 1.42.69 2.12L12.19 9.36l.96 3.83c.27 1.05-.88 1.89-1.8 1.31L8 12.4l-3.35 2.1c-.91.58-2.06-.26-1.8-1.31l.96-3.83L.78 6.83c-.83-.7-.39-2.05.69-2.12l3.94-.27z"/></svg>
                </div>
                <h3>{{ openMail.subject }}</h3>
                <p class="m-os-detail-meta">
                  <img v-if="openMail.avatar" :src="openMail.avatar" alt="" width="28" height="28" loading="lazy" />
                  <span><strong>{{ openMail.from }}</strong> <span>carlos@heroui.dev</span></span>
                </p>
                <p v-for="(line, i) in openMail.body.split('\n\n')" :key="i" class="m-os-detail-body">{{ line }}</p>
                <div class="m-os-detail-actions">
                  <Button size="sm" variant="primary">Reply</Button>
                </div>
              </article>
            </div>
          </div>
        </div>

        <div class="m-os-phone" aria-label="Official HeroUI Native phone inbox preview">
          <div class="m-os-phone-shell">
            <div class="m-os-phone-status" aria-hidden="true">
              <span class="m-os-phone-time">9:41</span>
              <span class="m-os-phone-island"></span>
              <span class="m-os-phone-signals">
                <svg viewBox="0 0 20 13" width="16" height="10"><path fill="currentColor" d="M19.2 1.15C19.2.51 18.72 0 18.13 0h-1.07C16.48 0 16 .51 16 1.15v9.93c0 .63.48 1.15 1.07 1.15h1.06c.6 0 1.07-.52 1.07-1.15zM12.83 2.45h1.07c.59 0 1.06.52 1.06 1.17v7.43c0 .65-.47 1.18-1.06 1.18h-1.07c-.59 0-1.07-.53-1.07-1.18V3.62c0-.65.48-1.17 1.07-1.17zM7.43 5.09H6.37c-.59 0-1.07.53-1.07 1.19v4.75c0 .66.48 1.19 1.07 1.19h1.06c.59 0 1.07-.53 1.07-1.19V6.28c0-.66-.48-1.19-1.07-1.19zM2.13 7.54H1.07C.48 7.54 0 8.06 0 8.71v2.34c0 .65.48 1.18 1.07 1.18h1.06c.59 0 1.07-.53 1.07-1.18V8.71c0-.65-.48-1.17-1.07-1.17z"/></svg>
                <svg viewBox="0 0 18 13" width="15" height="10"><path fill="currentColor" d="M8.57 2.47a8.2 8.2 0 0 1 6.68 2.57c.14.13.35.13.49 0l1.3-1.26a.35.35 0 0 0 0-.5C12.3-1.09 4.84-1.09.11 3.28a.35.35 0 0 0 0 .5l1.3 1.26c.13.13.35.13.48 0a6.6 6.6 0 0 1 6.68-2.57Zm0 4.22a5.2 5.2 0 0 1 3.67 1.44c.14.13.35.12.49 0l1.28-1.32a.35.35 0 0 0 0-.52 7.4 7.4 0 0 0-10.87 0 .35.35 0 0 0 0 .52l1.28 1.32c.14.13.35.13.49 0a5.2 5.2 0 0 1 3.66-1.44Zm2.52 2.8a.4.4 0 0 1-.1.28L8.81 12.22a.35.35 0 0 1-.48 0L6.15 9.76a.4.4 0 0 1 .11-.56 3.4 3.4 0 0 1 4.83 0c.07.07.11.17.11.28Z"/></svg>
                <svg viewBox="0 0 28 13" width="22" height="10"><rect height="12" opacity="0.35" rx="3.8" stroke="currentColor" width="24" x="0.5" y="0.5" fill="none"/><rect fill="currentColor" height="8" rx="2" width="18" x="2" y="2.5"/></svg>
              </span>
            </div>
            <div class="m-os-phone-top">
              <span>Inbox</span>
              <span class="m-os-phone-actions" aria-hidden="true">
                <span><svg viewBox="0 0 16 16" width="15" height="15"><path fill="currentColor" fill-rule="evenodd" d="M3 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M9.5 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m5 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" clip-rule="evenodd"/></svg></span>
                <span><svg viewBox="0 0 16 16" width="15" height="15"><path fill="currentColor" fill-rule="evenodd" d="M8 1.75a.75.75 0 0 1 .75.75v4.75h4.75a.75.75 0 0 1 0 1.5H8.75v4.75a.75.75 0 0 1-1.5 0V8.75H2.5a.75.75 0 0 1 0-1.5h4.75V2.5A.75.75 0 0 1 8 1.75" clip-rule="evenodd"/></svg></span>
              </span>
            </div>
            <div class="m-os-phone-search">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M11.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0m-.82 4.74a6 6 0 1 1 1.06-1.06l2.79 2.79a.75.75 0 1 1-1.06 1.06z" clip-rule="evenodd"/></svg>
              <span>Search...</span>
            </div>
            <div class="m-os-phone-list">
              <div v-for="(item, index) in mail.slice(0, 6)" :key="'p' + index" class="m-os-phone-row" :class="{ 'is-active': index === 0 }">
                <img v-if="item.avatar" :src="item.avatar" alt="" width="32" height="32" loading="lazy" />
                <span v-else class="m-os-gh" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 2.5a10 10 0 0 0-10 10c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34C5.68 17.31 5.03 17 5.03 17c-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85v2.74c0 .27.16.59.67.5 3.97-1.34 6.83-5.08 6.83-9.5a10 10 0 0 0-10-10Z"/></svg>
                </span>
                <span class="m-os-phone-copy">
                  <span class="m-os-phone-head"><strong>{{ item.from }}</strong><small>{{ item.when }}</small></span>
                  <span>{{ item.subject }}</span>
                  <em>{{ item.preview }}</em>
                </span>
              </div>
            </div>
          </div>
          <p class="m-os-phone-note">Phone layout shown from official HeroUI Native. This Vue port ships web components.</p>
        </div>
      </div>
      <div class="m-os-themebar" role="group" aria-label="Theme">
        <span class="m-os-theme-group">
          <span class="m-os-theme-label" aria-hidden="true">Accent</span>
          <div data-slot="color-slider" class="color-slider color-slider--accent" data-orientation="horizontal">
            <div
              class="color-slider__track"
              :style="{
                background: accentTrack,
                '--track-start-color': 'oklch(0.6204 0.195 0)',
                '--track-end-color': 'oklch(0.6204 0.195 360)',
              }"
            >
              <div
                data-slot="color-slider-thumb"
                class="color-slider__thumb"
                :style="{ left: accentThumbPercent, backgroundColor: accentColor }"
              ></div>
            </div>
            <input
              class="color-slider__input"
              type="range"
              min="0"
              max="360"
              step="0.01"
              aria-label="Accent"
              v-model.number="hue"
            />
          </div>
        </span>
        <span class="m-os-theme-group m-os-theme-group--base">
          <span class="m-os-theme-label" aria-hidden="true">Base</span>
          <div data-slot="color-slider" class="color-slider color-slider--base" data-orientation="horizontal">
            <div
              class="color-slider__track"
              :style="{
                background: baseTrack,
                '--track-start-color': `oklch(0.7 0 ${hue})`,
                '--track-end-color': `oklch(0.7 0.02 ${hue})`,
              }"
            >
              <div
                data-slot="color-slider-thumb"
                class="color-slider__thumb"
                :style="{ left: baseThumbPercent, backgroundColor: baseThumbColor }"
              ></div>
            </div>
            <input
              class="color-slider__input"
              type="range"
              min="0"
              max="100"
              step="1"
              aria-label="Base"
              v-model.number="base"
            />
          </div>
        </span>
        <label class="m-os-select">
          <span class="m-os-select-icon m-os-select-icon--text" aria-hidden="true">Aa</span>
          <select v-model="font" aria-label="Font">
            <option>Inter</option><option>Geist</option><option>DM Sans</option><option>Fraunces</option><option>JetBrains Mono</option>
          </select>
        </label>
        <label class="m-os-select">
          <svg class="m-os-select-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M4.5 3A1.5 1.5 0 0 0 3 4.5v1.75a.75.75 0 0 1-1.5 0V4.5a3 3 0 0 1 3-3h1.75a.75.75 0 0 1 0 1.5zM9 2.25a.75.75 0 0 1 .75-.75h1.75a3 3 0 0 1 3 3v1.75a.75.75 0 0 1-1.5 0V4.5A1.5 1.5 0 0 0 11.5 3H9.75A.75.75 0 0 1 9 2.25M2.25 9a.75.75 0 0 1 .75.75v1.75A1.5 1.5 0 0 0 4.5 13h1.75a.75.75 0 0 1 0 1.5H4.5a3 3 0 0 1-3-3V9.75A.75.75 0 0 1 2.25 9m11.5 0a.75.75 0 0 1 .75.75v1.75a3 3 0 0 1-3 3H9.75a.75.75 0 0 1 0-1.5h1.75a1.5 1.5 0 0 0 1.5-1.5V9.75a.75.75 0 0 1 .75-.75" clip-rule="evenodd"/></svg>
          <select v-model="radius" aria-label="Radius">
            <option>–</option><option>XS</option><option>S</option><option>M</option><option>L</option>
          </select>
        </label>
        <label class="m-os-select m-os-select--template">
          <svg class="m-os-select-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0-12.5M3.25 8a4.75 4.75 0 0 1 7.75-3.4l-5.4 5.4A4.73 4.73 0 0 1 3.25 8m2.6 3.4 5.4-5.4A4.75 4.75 0 0 1 5.85 11.4" clip-rule="evenodd"/></svg>
          <select v-model="template" aria-label="Template">
            <option value="default">Default</option><option value="sky">Sky</option><option value="lavender">Lavender</option><option value="mint">Mint</option>
          </select>
        </label>
        <a class="m-os-builder" :href="themeBuilderHref" target="_blank" rel="noreferrer noopener" aria-label="Open in theme builder">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12.012 10c.431.004.764-.15 1.002-.411.244-.268.486-.762.486-1.589a5.5 5.5 0 1 0-5.17 5.491 4.3 4.3 0 0 1-.106-.89 2.37 2.37 0 0 1 .495-1.48c.386-.493.92-.763 1.448-.914C10.69 10.06 11.303 10 12 10zM8.43 14.01v-.005zM12 11.5c1.66.013 3-1.25 3-3.5a7 7 0 1 0-7 7c2.19 0 2.011-.83 1.827-1.68-.194-.898-.393-1.82 2.173-1.82M9 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0m2 2.75a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-4.75-1a1 1 0 1 1-2 0 1 1 0 0 1 2 0M5.75 11a1 1 0 1 0 0-2 1 1 0 0 0 0 2" clip-rule="evenodd"/></svg>
        </a>
      </div>
    </div>

    <div class="m-os-prompt">
      <button class="m-os-copy" type="button" aria-describedby="copy-prompt-hint" @click="copyPrompt">
        <span class="m-os-copy-icons" aria-hidden="true">
          <span><img src="https://heroui.com/images/tools/prompt-cursor.svg" alt="" width="20" height="20" loading="lazy" /></span>
          <span><img src="https://heroui.com/images/tools/prompt-claude.svg" alt="" width="20" height="20" loading="lazy" /></span>
          <span><img src="https://heroui.com/images/tools/prompt-codex.svg" alt="" width="20" height="20" loading="lazy" /></span>
        </span>
        <span>{{ copied ? "Copied" : "Copy prompt" }}</span>
      </button>
      <p id="copy-prompt-hint" class="m-os-prompt-hint">Paste into Cursor, Claude Code, or Codex to set up HeroUI in your project.</p>
    </div>

    <div class="m-hero-actions" style="justify-content: flex-start">
      <CtaLink :href="siteRoutes.components">Browse components</CtaLink>
      <CtaLink :href="siteRoutes.playground" variant="secondary">Open playground</CtaLink>
    </div>
  </section>
</template>
