<script setup lang="ts">
import { computed, ref } from "vue";
import {
  Avatar,
  Button,
  Chip,
  Separator,
} from "@hero-ui-vue/vue";
import {
  blogPosts,
  officialLinks,
  proShowcases,
  quotes,
  siteRoutes,
  trustedBy,
  vueCopyPrompt,
} from "../site-routes";
import CtaLink from "./CtaLink.vue";

const products = [
  {
    id: "oss",
    title: "HeroUI Vue",
    copy: "Free, accessible Vue components. Set the theme once and the whole web surface follows.",
    stage: "#7cc4ff",
    href: siteRoutes.components,
    cta: "Browse components",
  },
  {
    id: "pro",
    title: "HeroUI Pro",
    copy: "Premium components, templates, and themes, with the AI tools and community to ship faster.",
    stage: "#c4b5fd",
    href: officialLinks.pro,
    cta: "Explore HeroUI Pro",
    external: true,
  },
  {
    id: "agents",
    title: "HeroUI Agents",
    copy: "An embeddable agent that understands your product, takes action, and replies with generative UI.",
    stage: "#86efac",
    href: officialLinks.agentsAccess,
    cta: "Request access",
    external: true,
  },
  {
    id: "space",
    title: "HeroSpace",
    copy: "Mail, calendar, support, tasks, and notes in one Mac app, with your agents working for you.",
    stage: "#fdba74",
    href: officialLinks.heroSpace,
    cta: "Explore HeroSpace",
    external: true,
  },
];

const activeProduct = ref(0);
const copied = ref(false);
const accent = ref("default");
const font = ref("Inter");
const radius = ref("m");
const selectedMail = ref(0);
const template = ref("Dashboard");
const theme = ref("default");
const agentExample = ref("Banking");
const chartIndex = ref(17);

const glyphs = "o%x4<:P/tV>La(,CA;d,RB>T-b11V>UVx<b)S#kA$Q-UmS8~*VU2^u/R;T>0_K8PBn".repeat(6).split("");

const mail = [
  { from: "Carlos Iglesias", when: "10:21 AM", subject: "Launch recap + next steps", preview: "We agreed on the final launch date (Tuesday the 24th)", body: "Quick recap from this morning's launch review so we have it in writing. We agreed on the final launch date (Tuesday the 24th) and the three must-ship items: onboarding tour, billing update flow, and the new analytics dashboard." },
  { from: "Stripe", when: "Yesterday", subject: "Invoice INV-0241 is due tomorrow", preview: "Invoice INV-0241 for $2,450.00 is due on April 30", body: "Invoice INV-0241 for $2,450.00 is due on April 30." },
  { from: "Flights", when: "Apr 22", subject: "Flight itinerary: SFO → NRT", preview: "You're booked on flight FL-482 to Tokyo", body: "You're booked on flight FL-482 to Tokyo." },
  { from: "GitHub", when: "9:02 AM", subject: "Review requested on PR #242", preview: "Review requested on #242 — fix(theme): token fallbacks", body: "Review requested on #242 — fix(theme): token fallbacks." },
  { from: "Maya Okafor", when: "Mon", subject: "Design review: dashboard v3", preview: "Pinging ahead of Friday's review with the latest frames", body: "Pinging ahead of Friday's review with the latest frames." },
];

const openMail = computed(() => mail[selectedMail.value] ?? mail[0]);

const downloads = [4.2, 5.1, 6.4, 7.8, 8.9, 10.4, 12.2, 14.1, 16.4, 18.8, 21.2, 23.6, 26.1, 28.4, 30.8, 33.2, 35.1, 36.9];
const chartPoints = computed(() => {
  const width = 640;
  const height = 150;
  return downloads
    .map((value, index) => {
      const x = (index / (downloads.length - 1)) * width;
      const y = height - (value / 40) * (height - 12) - 6;
      return `${x},${y}`;
    })
    .join(" ");
});
const activeDownload = computed(() => downloads[chartIndex.value] ?? downloads.at(-1));

const examples: Record<string, { ask: string; answer: string }> = {
  Banking: {
    ask: "Chart our balance over the last 6 months",
    answer: "The operating balance is up 44% since March, with the strongest gain after July.",
  },
  Maps: {
    ask: "Summarize this week's field visits",
    answer: "Twelve visits closed. Three sites still need a follow-up before Friday.",
  },
  Shopping: {
    ask: "Which products slipped this week?",
    answer: "Outerwear is down 6%. The rest of the catalog is flat to slightly up.",
  },
  Finance: {
    ask: "Compare MRR, gross burn, and runway",
    answer: "MRR is up, burn is flat, and runway moved from 14 months to 16.",
  },
  Travel: {
    ask: "What's still unbooked for the offsite?",
    answer: "Flights are ticketed. Two hotel rooms and the Thursday dinner are open.",
  },
  Email: {
    ask: "Draft a reply to the launch recap",
    answer: "A short reply is ready. It confirms Tuesday the 24th and the 10:30 sync.",
  },
};

const features = [
  { title: "Join every call prepared", copy: "An agent reads the invite, your notes, and past mail, then writes down what you owe the guests." },
  { title: "Replies already drafted", copy: "Your agent drafts replies to the mail waiting on you, in your voice, and saves them in Gmail." },
  { title: "Everything you owe, in one list", copy: "Promises from your mail, tickets, and calls become tasks that link back to where they came from." },
  { title: "You approve what goes out", copy: "Drafts, calendar changes, and task edits wait for your OK, and run on your own Claude or ChatGPT plan." },
];

const agentPoints = [
  { title: "Connect your stack", copy: "Give the agent product data and actions while the signed-in user's permissions stay in place." },
  { title: "Gate sensitive actions", copy: "Require explicit approval before the agent changes records, filters, or workflows." },
  { title: "Customize to your needs", copy: "Match your agent to your product with full control over its design system, layout, and visual style." },
  { title: "See how your agent performs", copy: "Track agent usage, users, conversations, performance, and activity from one place." },
];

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

function external(href: string) {
  return href.startsWith("http");
}
</script>

<template>
  <section class="m-logo-cloud" aria-label="Teams using HeroUI">
    <p class="m-logo-label">Trusted by teams and builders at</p>
    <ul class="sr-only">
      <li v-for="name in trustedBy" :key="name">{{ name }}</li>
    </ul>
    <div class="m-marquee" aria-hidden="true">
      <div class="m-marquee-track">
        <span v-for="(name, index) in [...trustedBy, ...trustedBy]" :key="name + index" class="m-wordmark">{{ name }}</span>
      </div>
    </div>
  </section>

  <section id="products" class="m-wrap m-section" aria-labelledby="products-heading">
    <div class="m-section-head">
      <div>
        <p class="m-kicker">Products</p>
        <h2 class="m-statement" id="products-heading">All you need to ship <span>beautiful interfaces.</span></h2>
      </div>
      <p class="m-section-copy">
        Each product stands on its own. Start with free Vue components, add Pro to ship faster, embed Agents to make your product AI-native, and run your day from HeroSpace.
      </p>
    </div>
    <div class="m-products" role="list">
      <button
        v-for="(product, index) in products"
        :key="product.id"
        class="m-product"
        :class="{ 'is-active': activeProduct === index }"
        type="button"
        role="listitem"
        :aria-pressed="activeProduct === index"
        @click="activeProduct = index"
      >
        <span class="m-product-stage" :style="{ '--stage': product.stage }" aria-hidden="true">
          <span v-if="product.id === 'oss'" class="m-stage-card" style="left: 10%; top: 16%; width: 78%; padding: 0.9rem">
            <strong>Button</strong>
            <span style="display: flex; gap: 0.4rem; margin-top: 0.7rem">
              <span class="m-chip">Primary</span>
              <span class="m-chip">Outline</span>
            </span>
          </span>
          <span v-else-if="product.id === 'pro'" class="m-stage-card" style="left: 14%; top: 22%; width: 70%; padding: 0.9rem">
            <strong>Demons</strong>
            <span class="m-muted" style="display: block">Single · John Smith</span>
            <span style="display: block; height: 0.35rem; margin-top: 0.8rem; border-radius: 999px; background: var(--default)"><span style="display: block; width: 42%; height: 100%; border-radius: inherit; background: var(--foreground)"></span></span>
          </span>
          <span v-else-if="product.id === 'agents'" class="m-stage-card" style="left: 12%; top: 18%; width: 76%; padding: 0.9rem">
            <strong>Balance</strong>
            <span class="m-muted" style="display: block">Up 44.4% since March</span>
          </span>
          <span v-else class="m-stage-card" style="left: 16%; top: 20%; width: 68%; padding: 0.9rem">
            <strong>Today</strong>
            <span class="m-muted" style="display: block">3 tasks · 1 draft waiting</span>
          </span>
        </span>
        <span>
          <h3>{{ product.title }}</h3>
          <p>{{ product.copy }}</p>
        </span>
      </button>
    </div>
    <div class="m-hero-actions" style="justify-content: flex-start">
      <CtaLink
        :href="products[activeProduct].href"
        :external="products[activeProduct].external"
      >
        {{ products[activeProduct].cta }}
      </CtaLink>
    </div>
  </section>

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

  <section id="pro" class="m-wrap m-section" aria-labelledby="pro-heading">
    <div class="m-section-head">
      <div>
        <p class="m-kicker">HeroUI Pro</p>
        <h2 class="m-statement" id="pro-heading">Move faster <span>with HeroUI Pro.</span></h2>
      </div>
      <p class="m-section-copy">
        Components, templates, and AI tooling for React and React Native. Made for teams that care about the details. Pro is an official HeroUI product, not part of this Vue repo.
      </p>
    </div>
    <div class="m-bento">
      <a v-for="item in proShowcases" :key="item.name" :href="item.href" target="_blank" rel="noreferrer noopener">
        <span class="m-sketch" aria-hidden="true"></span>
        <strong style="margin-top: 0.8rem">{{ item.name }}</strong>
        <span class="m-muted">{{ item.surface }}</span>
      </a>
    </div>
    <div class="m-section-head" style="margin-top: 4rem">
      <div>
        <p class="m-kicker">Pro templates</p>
        <h2 class="m-statement">Start closer <span>to finished.</span></h2>
      </div>
      <p class="m-section-copy">Full-page, responsive templates for dashboards, CRM, mail, chat, and finance. Strong structure from the first commit.</p>
    </div>
    <div class="m-segment" style="margin-top: 1.25rem">
      <button v-for="name in ['Dashboard', 'Mail', 'Chat', 'CRM', 'Finances']" :key="name" type="button" :aria-pressed="template === name" @click="template = name">{{ name }}</button>
    </div>
    <div class="m-template" :data-theme="theme">
      <div class="m-template-window">
        <p class="m-muted">{{ template }} template</p>
        <h3 class="m-statement" style="font-size: 1.8rem; margin-top: 0.4rem">Open the {{ template }} preview</h3>
        <p style="margin-top: 0.6rem">Theme preview: {{ theme }}.</p>
      </div>
    </div>
    <div class="m-segment" style="margin-top: 0.8rem">
      <button v-for="name in ['default', 'glass', 'mouve', 'brutalism']" :key="name" type="button" :aria-pressed="theme === name" @click="theme = name">{{ name === 'default' ? 'Default' : name[0].toUpperCase() + name.slice(1) }}</button>
    </div>
    <div class="m-feature-grid">
      <article class="m-feature"><h3>Premium components</h3><p class="m-muted">Kanban, data grid, charts, command menu, and more.</p></article>
      <article class="m-feature"><h3>Full templates</h3><p class="m-muted">Complete apps for web and mobile, ready to make your own.</p></article>
      <article class="m-feature"><h3>Design systems</h3><p class="m-muted">Figma files and themes that stay in sync with code.</p></article>
      <article class="m-feature"><h3>Web and mobile</h3><p class="m-muted">The same design language across web, iOS, and Android.</p></article>
    </div>
    <div class="m-hero-actions" style="justify-content: flex-start">
      <CtaLink :href="officialLinks.pro" external>Explore HeroUI Pro</CtaLink>
      <CtaLink :href="officialLinks.proPricing" variant="secondary" external>View pricing</CtaLink>
      <CtaLink :href="officialLinks.templatePreview" variant="tertiary" external>Open the Dashboard template preview</CtaLink>
    </div>
  </section>

  <section id="agents" class="m-wrap m-section" aria-labelledby="agents-heading">
    <div class="m-section-head">
      <div>
        <p class="m-kicker">HeroUI Agents (beta)</p>
        <h2 class="m-statement" id="agents-heading">Turn every product into <span>an AI-native experience.</span></h2>
      </div>
      <p class="m-section-copy">An agent that understands your product, takes action, and generates the right interface. It works for your users, inside your app. Agents ship from HeroUI, not from this Vue repository.</p>
    </div>
    <div class="m-chat">
      <div class="m-chat-panel">
        <h3>How can Banking Copilot help?</h3>
        <p class="m-muted">Live answers with charts, metrics, and tables.</p>
        <div class="m-suggestions">
          <button type="button" aria-pressed="true">Chart MRR growth over the last 12 months</button>
          <button type="button">Compare MRR, gross burn, net burn, and runway</button>
          <button type="button">Rank our top vendors over the last 7 days</button>
        </div>
        <p class="m-chart-note">Agent may make mistakes. Verify all outputs. Powered by HeroUI.</p>
      </div>
      <aside class="m-chat-panel">
        <p><strong>{{ agentExample }}</strong> example. Asked: {{ examples[agentExample].ask }}</p>
        <p style="margin-top: 0.7rem">{{ examples[agentExample].answer }}</p>
        <div class="m-example-tabs" style="display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 1rem">
          <button v-for="name in Object.keys(examples)" :key="name" type="button" :aria-pressed="agentExample === name" @click="agentExample = name">{{ name }}</button>
        </div>
      </aside>
    </div>
    <div class="m-feature-grid">
      <article v-for="item in agentPoints" :key="item.title" class="m-feature">
        <h3>{{ item.title }}</h3>
        <p class="m-muted">{{ item.copy }}</p>
      </article>
    </div>
    <div class="m-hero-actions" style="justify-content: flex-start">
      <CtaLink :href="officialLinks.agentsAccess" external>Request access</CtaLink>
      <CtaLink :href="officialLinks.agentsExamples" variant="secondary" external>View all examples</CtaLink>
    </div>
  </section>

  <section id="herospace" class="m-wrap m-section" aria-labelledby="space-heading">
    <div class="m-section-head">
      <div>
        <p class="m-kicker">HeroSpace (alpha)</p>
        <h2 class="m-statement" id="space-heading">Everything that matters, <span>in one workspace.</span></h2>
      </div>
      <p class="m-section-copy">Mail, calendar, support, tasks, and notes in one Mac app, run by the agents you already pay for. HeroSpace is the official Mac app.</p>
    </div>
    <div class="m-feature-grid">
      <article v-for="item in features" :key="item.title" class="m-feature">
        <h3>{{ item.title }}</h3>
        <p class="m-muted">{{ item.copy }}</p>
      </article>
    </div>
    <div class="m-hero-actions" style="justify-content: flex-start">
      <CtaLink :href="officialLinks.heroSpaceAccess" external>Request early access</CtaLink>
      <CtaLink :href="officialLinks.heroSpace" variant="secondary" external>Explore HeroSpace</CtaLink>
    </div>
  </section>

  <section id="ai" class="m-wrap m-section" aria-labelledby="ai-heading">
    <div class="m-section-head">
      <div>
        <p class="m-kicker">AI tooling</p>
        <h2 class="m-statement" id="ai-heading">Supercharge your <span>AI workflow.</span></h2>
      </div>
      <p class="m-section-copy">Build faster with official Skills and MCPs. Those products live on heroui.com. This port documents the Vue equivalents separately.</p>
    </div>
    <div class="m-hero-actions" style="justify-content: flex-start">
      <CtaLink :href="officialLinks.reactMcp" external>Connect MCP</CtaLink>
      <CtaLink :href="officialLinks.reactSkills" variant="secondary" external>Install skills</CtaLink>
      <CtaLink :href="siteRoutes.vueSkills" variant="tertiary">Vue agent notes</CtaLink>
    </div>
  </section>

  <section id="community" class="m-wrap m-section" aria-labelledby="community-heading">
    <div class="m-section-head">
      <div>
        <p class="m-kicker">Community</p>
        <h2 class="m-statement" id="community-heading">Built in the open. <span>Shaped by the community.</span></h2>
      </div>
    </div>
    <div class="m-stat-grid">
      <a class="m-stat" :href="officialLinks.githubOrg" target="_blank" rel="noreferrer noopener">
        <strong>38.3k+</strong>
        <h3>GitHub stars, combined</h3>
        <p class="m-muted">Across HeroUI, HeroUI Native, and Tailwind Variants.</p>
      </a>
      <a class="m-stat" :href="officialLinks.yc" target="_blank" rel="noreferrer noopener">
        <strong>YC</strong>
        <h3>Backed by Y Combinator</h3>
        <p class="m-muted">A focused team building the UI ecosystem for your next product.</p>
      </a>
      <a class="m-stat" :href="officialLinks.discord" target="_blank" rel="noreferrer noopener">
        <strong>10k+</strong>
        <h3>Discord members</h3>
        <p class="m-muted">Get help, share what you ship, and shape what comes next.</p>
      </a>
    </div>
    <div class="m-chat-panel" style="margin-top: 1rem">
      <p>A growing developer community.</p>
      <p class="m-muted">Monthly npm downloads across the official open source projects. 36.9M+ monthly downloads, combined.</p>
      <svg class="m-chart" viewBox="0 0 640 150" role="img" aria-label="Illustrative growth curve">
        <polyline :points="chartPoints" fill="none" stroke="currentColor" stroke-width="3" />
      </svg>
      <label class="m-chart-note" for="download-scrubber">
        Illustrative growth curve, not a live npm feed. Point {{ chartIndex + 1 }} of {{ downloads.length }}: {{ activeDownload }}M.
        <input id="download-scrubber" v-model.number="chartIndex" type="range" min="0" :max="downloads.length - 1" />
      </label>
      <p class="m-chart-note">The 36.9M+ figure is the official HeroUI ecosystem total published on heroui.com. It is not a download count for this Vue port.</p>
    </div>
  </section>

  <section id="testimonials" class="m-wrap m-section" aria-labelledby="quotes-heading">
    <div class="m-section-head">
      <div>
        <p class="m-kicker">Testimonials</p>
        <h2 class="m-statement" id="quotes-heading">In their words. <span>From the people building with HeroUI.</span></h2>
      </div>
    </div>
    <ul class="sr-only">
      <li v-for="quote in quotes" :key="quote.name + quote.role">{{ quote.text }} — {{ quote.name }}, {{ quote.role }}</li>
    </ul>
    <div class="m-marquee" style="margin-top: 1.5rem" aria-hidden="true">
      <div class="m-quote-track">
        <blockquote v-for="(quote, index) in [...quotes, ...quotes]" :key="quote.name + index" class="m-quote">
          <p>{{ quote.text }}</p>
          <footer>{{ quote.name }} · {{ quote.role }}</footer>
        </blockquote>
      </div>
    </div>
  </section>

  <section id="blog" class="m-wrap m-section" aria-labelledby="blog-heading">
    <div class="m-section-head">
      <div>
        <p class="m-kicker">Blog</p>
        <h2 class="m-statement" id="blog-heading">From the blog. <span>Guides and updates.</span></h2>
      </div>
      <CtaLink :href="officialLinks.blog" variant="secondary" external>All posts</CtaLink>
    </div>
    <div class="m-post-grid">
      <a v-for="post in blogPosts" :key="post.href" class="m-post" :href="post.href" target="_blank" rel="noreferrer noopener">
        <p class="m-muted">{{ post.date }}</p>
        <h3>{{ post.title }}</h3>
      </a>
    </div>
  </section>

  <section class="m-wrap m-section" aria-labelledby="close-heading">
    <div class="m-close">
      <h2 class="m-statement" id="close-heading">Ready for you <span>and your agents.</span></h2>
      <div class="m-close-actions">
        <CtaLink :href="siteRoutes.components">Browse components</CtaLink>
        <CtaLink :href="officialLinks.pro" variant="secondary" external>Get HeroUI Pro</CtaLink>
        <CtaLink :href="officialLinks.agentsAccess" variant="tertiary" external>Request Agents access</CtaLink>
        <CtaLink :href="officialLinks.heroSpaceAccess" variant="ghost" external>Request HeroSpace access</CtaLink>
        <CtaLink :href="siteRoutes.playground" variant="secondary">Open playground</CtaLink>
      </div>
    </div>
  </section>
</template>
