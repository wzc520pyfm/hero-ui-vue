/**
 * Public routes for the Vite site.
 *
 * `/` is the marketing homepage. The component gallery lives at `/playground`.
 * Docs stay on the VitePress base `/docs/` (English `/docs/vue/…`, Chinese `/docs/zh/vue/…`).
 * Commercial HeroUI products are not sold from this Vue port; their CTAs use the official sites.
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
      {
        title: "HeroUI Pro",
        detail: "Official premium components, templates, and themes.",
        href: officialLinks.pro,
        external: true,
      },
      {
        title: "HeroUI Agents",
        detail: "Official embeddable agent for your product.",
        href: officialLinks.agents,
        external: true,
      },
      {
        title: "HeroSpace",
        detail: "Official Mac app for mail, calendar, and tasks.",
        href: officialLinks.heroSpace,
        external: true,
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
        title: "Blog",
        detail: "Guides on the official HeroUI site.",
        href: officialLinks.blog,
        external: true,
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
    title: "HeroUI Pro",
    links: [
      { label: "Components", href: officialLinks.proComponents, external: true },
      { label: "Templates", href: officialLinks.proTemplates, external: true },
      { label: "Native components", href: officialLinks.proNativeComponents, external: true },
      { label: "Native templates", href: officialLinks.proNativeTemplates, external: true },
      { label: "Design Systems", href: officialLinks.proDesignSystems, external: true },
      { label: "Theming", href: officialLinks.proTheming, external: true },
      { label: "Figma", href: officialLinks.proFigma, external: true },
      { label: "Pricing", href: officialLinks.proPricing, external: true },
      { label: "Licensing", href: officialLinks.proLicensing, external: true },
    ],
  },
  {
    title: "HeroUI Agents",
    links: [
      { label: "Documentation", href: officialLinks.agentsDocs, external: true },
      { label: "Installation", href: officialLinks.agentsInstall, external: true },
      { label: "Quickstart", href: officialLinks.agentsQuickstart, external: true },
      { label: "Generative UI", href: officialLinks.agentsGenerative, external: true },
      { label: "Client tools", href: officialLinks.agentsTools, external: true },
      { label: "Knowledge base", href: officialLinks.agentsKnowledge, external: true },
      { label: "API reference", href: officialLinks.agentsApi, external: true },
      { label: "Examples", href: officialLinks.agentsExamples, external: true },
      { label: "Live demos", href: officialLinks.agentsDemos, external: true },
      { label: "Request access", href: officialLinks.agentsAccess, external: true },
    ],
  },
  {
    title: "For coding agents",
    links: [
      { label: "React MCP", href: officialLinks.reactMcp, external: true },
      { label: "Native MCP", href: officialLinks.nativeMcp, external: true },
      { label: "Pro React MCP", href: officialLinks.proMcp, external: true },
      { label: "Pro Native MCP", href: officialLinks.proNativeMcp, external: true },
      { label: "Agents MCP", href: officialLinks.agentsMcp, external: true },
      { label: "Agent skills", href: officialLinks.reactSkills, external: true },
      { label: "Design Taste", href: officialLinks.proTaste, external: true },
      { label: "Vue agent notes", href: siteRoutes.vueSkills },
      { label: "llms.txt", href: officialLinks.reactLlms, external: true },
      { label: "AGENTS.md", href: officialLinks.reactAgentsMd, external: true },
      { label: "CLI", href: officialLinks.reactCli, external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: officialLinks.about, external: true },
      { label: "Blog", href: officialLinks.blog, external: true },
      { label: "Enterprise", href: officialLinks.enterprise, external: true },
      { label: "Contact", href: officialLinks.contact, external: true },
      { label: "Discord", href: officialLinks.discord, external: true },
      { label: "Privacy", href: officialLinks.privacy, external: true },
      { label: "Terms", href: officialLinks.terms, external: true },
      { label: "License", href: officialLinks.license, external: true },
    ],
  },
];

export const trustedBy = [
  "Apple",
  "Unisys",
  "Hitachi",
  "BC Ferries",
  "Mater Private",
  "NMI",
  "Aisera",
  "Winningtemp",
  "MrBeast",
  "Mysten Labs",
  "Yazen",
  "Expatrio",
  "Higgsfield AI",
  "Bland AI",
  "Nixtla",
  "National Australia Bank",
  "Recare",
  "Toptal",
  "ByteDance",
  "FlutterFlow",
  "Euronet",
  "GetResponse",
  "Tidio",
  "Happy Scribe",
  "InBody",
  "Breezy HR",
  "UC Berkeley",
  "University of Waterloo",
  "Chalmers",
  "IEEE",
] as const;

export interface Quote {
  text: string;
  name: string;
  role: string;
}

export const quotes: Quote[] = [
  {
    text: "@hero_ui is hands down the best library I've worked with so far! Having a great UI/UX design has never been this easy. Honestly impressed about how fast it is to have a clean looking dashboard with it using the Theme Builder. This is how a modern library should feel! 5/5",
    name: "HeroSynapsis",
    role: "@HeroSynapsis",
  },
  {
    text: "Also ditched shadcn lately in favour of HeroUI, less to maintain and things look good right away. Simplicity lol",
    name: "chris jayden",
    role: "Building @langrelay",
  },
  {
    text: "Beautiful animated and customizable components! Probably my favorite component UI library for React/NextJS. I use it with App Router, many components work in React server components, but obviously more complex components will only work in client components.",
    name: "Noah Youngs",
    role: "Product Hunt",
  },
  {
    text: "There is no better library. I love you guys",
    name: "Jeff Scott",
    role: "Software Engineer",
  },
  {
    text: "First of all, congrats on Hero UI - the design system, DX, and accessibility are just amazing. I used Hero UI (formerly NextUI) in several React projects and really loved the experience.",
    name: "ValentinOsvaldo",
    role: "GitHub",
  },
  {
    text: "NextUI components are beautiful and super easy to integrate. It saves much of the design hassle!",
    name: "Hyun Jie Jung",
    role: "Weavel",
  },
  {
    text: "Also love hero ui for native we use it for our savari apps",
    name: "Romi",
    role: "Savari apps",
  },
  {
    text: "NextUI was instrumental in providing a modern, sleek, and accessible design framework for our application. Its pre-built components and design tokens facilitated rapid development and ensured a polished look and feel. NextUI’s focus on performance and simplicity aligned perfectly with our goals of delivering a seamless and intuitive user experience.",
    name: "Kazim Mohammed",
    role: "SalesPort",
  },
  {
    text: "There is nothing I can't build with this stack. @tan_stack + @hero_ui + @convex + @expo. Literally my starting point to build anything I want.",
    name: "Jeff Scott",
    role: "Software Engineer",
  },
  {
    text: "NextUI helps us build good-looking and fast React interfaces without extra effort. It keeps our code clean and simple.",
    name: "Alexander Winter",
    role: "LLMs",
  },
  {
    text: "Great to see my fix landed! Awesome package and always quick to fix bugs!",
    name: "Eliot Gevers",
    role: "@EliotGevers",
  },
  {
    text: "I was a bit hesitant at first, but totally worth the price. The cost of this is very low imo.",
    name: "J4v4Scr1pt",
    role: "GitHub",
  },
  {
    text: "Love it!! Thanks for all your hard work and congrats on the 2.0 launch. I'm a TailwindCSS addict, so this is going straight into my bookmarks and put to use!",
    name: "Moritz Tomasi",
    role: "Mailbites",
  },
  {
    text: "Is there a way to leave a review for this library? It's incredible how easy it is to pull off a crazy looking UI with basically zero time. Also the UX is impeccable. Hands down the best library I've found so far",
    name: "HeroSynapsis",
    role: "Discord",
  },
  {
    text: "heroui is one of the best libraries to use",
    name: "Jacob",
    role: "Founder @TryAffRev",
  },
  {
    text: "Really Amazing UI library that helped boost the development by a lot.",
    name: "Kais radwan",
    role: "Userium",
  },
  {
    text: "Our UI was powered by NextUI, We love it. keep up the good work guys.",
    name: "Wassim",
    role: "Product Hunt",
  },
  {
    text: "Yep, saves a lot of time for me and looks great! :)",
    name: "Dmytro",
    role: "Principal engineer",
  },
  {
    text: "Yeah, what I really love about HeroUI is how clean and consistent everything feels, plus the interactions and feedback are super smooth. It just feels so nice to use.",
    name: "Be Less",
    role: "An indie developer following AI.",
  },
  {
    text: "I love HeroUI - an amazing product with what must be a great team behind it.",
    name: "M. B. Kaufman",
    role: "Agentic/Software Architect",
  },
  {
    text: "u guys keep shipping, preordering pro was money well spent :D Thanks",
    name: "Andrei Man",
    role: "MRR - Error 500",
  },
];

export const blogPosts = [
  {
    title: "How Styling and Theming Work in HeroUI Native",
    date: "Jul 31, 2026",
    href: officialLinks.blogNativeTheme,
  },
  {
    title: "Why Choose HeroUI for Your Design System",
    date: "May 17, 2026",
    href: officialLinks.blogDesignSystem,
  },
  {
    title: "12 Best React UI Component Libraries in 2026",
    date: "May 16, 2026",
    href: officialLinks.blogLibraries,
  },
] as const;

export const proShowcases = [
  { name: "Command", surface: "Web and mobile", href: officialLinks.command },
  { name: "Kanban", surface: "Web and mobile", href: officialLinks.kanban },
  { name: "Stats", surface: "Web and mobile", href: officialLinks.kpi },
  { name: "Filters", surface: "Web and mobile", href: officialLinks.filters },
  { name: "Agenda", surface: "Web and mobile", href: officialLinks.agenda },
  { name: "DataGrid", surface: "Web and mobile", href: officialLinks.dataGrid },
] as const;
