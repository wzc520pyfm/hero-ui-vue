/**
 * Public routes for the Vite site.
 *
 * `/` is the marketing homepage. The component gallery lives at `/playground`.
 * Docs stay on the VitePress base `/docs/` (English `/docs/vue/…`, Chinese `/docs/zh/vue/…`).
 * HeroUI Pro, HeroUI Agents, and HeroSpace are official HeroUI products surfaced on the homepage;
 * they are not Vue products in this repo. Open-source Vue CTAs stay on this site.
 */

export const siteRoutes = {
  home: "/",
  playground: "/playground",
  docsRoot: "/docs/",
  docsVue: "/docs/vue/",
  docsZh: "/docs/zh/vue/",
  quickStart: "/docs/vue/getting-started/quick-start",
  components: "/docs/vue/components/button",
  theming: "/docs/vue/getting-started/theming",
  styling: "/docs/vue/getting-started/styling",
  principles: "/docs/vue/getting-started/design-principles",
  vueSkills: "/docs/vue/getting-started/agent-skills",
  vueMcp: "/docs/vue/getting-started/mcp-server",
} as const;

export const officialLinks = {
  reactDocs: "https://heroui.com/docs/react/getting-started",
  reactComponents: "https://heroui.com/docs/react/components",
  reactTheming: "https://heroui.com/docs/react/getting-started/theming",
  reactStyling: "https://heroui.com/docs/react/getting-started/styling",
  reactPrinciples: "https://heroui.com/docs/react/getting-started/design-principles",
  reactMigration: "https://heroui.com/docs/react/migration",
  reactReleases: "https://heroui.com/docs/react/releases",
  reactMcp: "https://heroui.com/docs/react/getting-started/mcp-server",
  reactSkills: "https://heroui.com/docs/react/getting-started/agent-skills",
  reactLlms: "https://heroui.com/docs/react/getting-started/llms-txt",
  reactAgentsMd: "https://heroui.com/docs/react/getting-started/agents-md",
  reactCli: "https://heroui.com/docs/react/getting-started/cli",
  nativeDocs: "https://heroui.com/docs/native/getting-started",
  nativeComponents: "https://heroui.com/docs/native/components",
  nativeTheming: "https://heroui.com/docs/native/getting-started/theming",
  nativeStyling: "https://heroui.com/docs/native/getting-started/styling",
  nativeAnimation: "https://heroui.com/docs/native/getting-started/animation",
  nativePrinciples: "https://heroui.com/docs/native/getting-started/design-principles",
  nativeReleases: "https://heroui.com/docs/native/releases",
  nativeMcp: "https://heroui.com/docs/native/getting-started/mcp-server",
  pro: "https://heroui.pro",
  proPricing: "https://heroui.pro/pricing",
  proComponents: "https://heroui.pro/docs/react/components",
  proTemplates: "https://heroui.pro/docs/react/templates",
  proNativeComponents: "https://heroui.pro/docs/native/components",
  proNativeTemplates: "https://heroui.pro/docs/native/templates",
  proDesignSystems: "https://heroui.pro/ds",
  proTheming: "https://heroui.pro/docs/react/getting-started/theming",
  proFigma: "https://heroui.pro/docs/react/getting-started/figma",
  proLicensing: "https://heroui.pro/docs/react/getting-started/licensing",
  proMcp: "https://heroui.pro/docs/react/getting-started/mcp-server",
  proNativeMcp: "https://heroui.pro/docs/native/getting-started/mcp-server",
  proTaste: "https://heroui.pro/docs/react/getting-started/design-taste",
  command: "https://heroui.pro/docs/react/components/command",
  kanban: "https://heroui.pro/docs/react/components/kanban",
  kpi: "https://heroui.pro/docs/react/components/kpi",
  filters: "https://heroui.pro/docs/react/components/checkbox-button-group",
  agenda: "https://heroui.pro/docs/react/components/agenda",
  dataGrid: "https://heroui.pro/docs/react/components/data-grid",
  templatePreview: "https://template-dashboard.heroui.pro",
  themes: "https://heroui.com/themes",
  agents: "https://heroui.pro/agents",
  agentsAccess: "https://heroui.pro/agents#beta-access",
  agentsDocs: "https://heroui.pro/docs/agents",
  agentsInstall: "https://heroui.pro/docs/agents/installation",
  agentsQuickstart: "https://heroui.pro/docs/agents/quickstart",
  agentsGenerative: "https://heroui.pro/docs/agents/what-is-generative-ui",
  agentsTools: "https://heroui.pro/docs/agents/api-reference/client-tools",
  agentsKnowledge: "https://heroui.pro/docs/agents/configure/knowledge-base",
  agentsApi: "https://heroui.pro/docs/agents/api-reference",
  agentsExamples: "https://heroui.pro/docs/agents/examples",
  agentsDemos: "https://agent-demos.heroui.pro/",
  agentsMcp: "https://heroui.pro/docs/agents/mcp",
  heroSpace: "https://herospace.ai",
  heroSpaceAccess: "https://herospace.ai/request-access",
  enterprise: "https://heroui.pro/contact",
  blog: "https://heroui.com/blog",
  blogNativeTheme: "https://heroui.com/blog/styling-and-theming-in-heroui-native",
  blogDesignSystem: "https://heroui.com/blog/why-choose-heroui-for-your-design-system",
  blogLibraries: "https://heroui.com/blog/best-react-ui-component-libraries",
  showcase: "https://heroui.com/showcase",
  about: "https://heroui.com/about",
  contact: "https://heroui.com/contact",
  privacy: "https://heroui.com/privacy",
  terms: "https://heroui.pro/terms",
  license: "https://github.com/heroui-inc/heroui/blob/main/LICENSE",
  trust: "https://trust.heroui.pro",
  discord: "https://discord.gg/9b6yyZKmH4",
  githubOrg: "https://github.com/heroui-inc",
  githubReact: "https://github.com/heroui-inc/heroui",
  githubNative: "https://github.com/heroui-inc/heroui-native",
  vueRepo: "https://github.com/wzc520pyfm/hero-ui-vue",
  yc: "https://www.ycombinator.com/companies/heroui",
  x: "https://x.com/hero_ui",
  roadmapReact: "https://herouiv3.featurebase.app/roadmap",
  roadmapNative: "https://herouinative.featurebase.app/roadmap",
  iosDemo: "https://apps.apple.com/app/id6757860059",
} as const;

export interface NavLink {
  title: string;
  detail: string;
  href: string;
  external?: boolean;
}

export interface NavGroup {
  id: string;
  label: string;
  items: NavLink[];
}

export const primaryNav: NavGroup[] = [
  {
    id: "products",
    label: "Products",
    items: [
      {
        title: "HeroUI Vue",
        detail: "Free Vue components on official styles.",
        href: siteRoutes.docsVue,
      },
    ],
  },
  {
    id: "docs",
    label: "Docs",
    items: [
      {
        title: "Vue quick start",
        detail: "Install the Vue port and official styles.",
        href: siteRoutes.quickStart,
      },
      {
        title: "Vue components",
        detail: "Buttons, forms, overlays, and the rest of the port.",
        href: siteRoutes.components,
      },
      {
        title: "中文文档",
        detail: "The same Vue docs in Chinese.",
        href: siteRoutes.docsZh,
      },
      {
        title: "Official React",
        detail: "HeroUI React documentation on heroui.com.",
        href: officialLinks.reactDocs,
        external: true,
      },
      {
        title: "Official Native",
        detail: "HeroUI Native. This port has no native surface.",
        href: officialLinks.nativeDocs,
        external: true,
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    items: [
      {
        title: "Playground",
        detail: "Live Vue component gallery.",
        href: siteRoutes.playground,
      },
      {
        title: "Showcase",
        detail: "Products built with official HeroUI.",
        href: officialLinks.showcase,
        external: true,
      },
      {
        title: "Discord",
        detail: "The official HeroUI community.",
        href: officialLinks.discord,
        external: true,
      },
      {
        title: "GitHub",
        detail: "This Vue port's repository.",
        href: officialLinks.vueRepo,
        external: true,
      },
    ],
  },
];

export const enterpriseHref = officialLinks.enterprise;

/** Prompt copied from the open-source section. Describes this Vue port, not the React package. */
export const vueCopyPrompt = [
  "Set up Hero UI Vue, a Vue 3 port of Hero UI.",
  "Use official @heroui/styles for every visual. Do not add a React runtime and do not install @heroui/react.",
  "Import components from this repository's @hero-ui-vue/vue package.",
  "Follow /docs/vue/getting-started/quick-start.",
  "Open the component gallery at /playground.",
].join(" ");

export interface FooterColumn {
  title: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
}

export const footerColumns: FooterColumn[] = [
  {
    title: "HeroUI Vue",
    links: [
      { label: "Quick start", href: siteRoutes.quickStart },
      { label: "Components", href: siteRoutes.components },
      { label: "Theming", href: siteRoutes.theming },
      { label: "Styling", href: siteRoutes.styling },
      { label: "Design principles", href: siteRoutes.principles },
      { label: "Playground", href: siteRoutes.playground },
      { label: "中文文档", href: siteRoutes.docsZh },
      { label: "GitHub", href: officialLinks.vueRepo, external: true },
    ],
  },
  {
    title: "Official HeroUI",
    links: [
      { label: "React quick start", href: officialLinks.reactDocs, external: true },
      { label: "React components", href: officialLinks.reactComponents, external: true },
      { label: "Native quick start", href: officialLinks.nativeDocs, external: true },
      { label: "Native components", href: officialLinks.nativeComponents, external: true },
      { label: "Showcase", href: officialLinks.showcase, external: true },
      { label: "React roadmap", href: officialLinks.roadmapReact, external: true },
      { label: "React GitHub", href: officialLinks.githubReact, external: true },
    ],
  },
  {
    title: "For coding agents",
    links: [
      { label: "Connect MCP", href: siteRoutes.vueMcp },
      { label: "Install skills", href: siteRoutes.vueSkills },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: officialLinks.about, external: true },
      { label: "Enterprise", href: officialLinks.enterprise, external: true },
      { label: "Contact", href: officialLinks.contact, external: true },
      { label: "Discord", href: officialLinks.discord, external: true },
      { label: "Privacy", href: officialLinks.privacy, external: true },
      { label: "Terms", href: officialLinks.terms, external: true },
      { label: "License", href: officialLinks.license, external: true },
    ],
  },
];

