import { defineConfig, type DefaultTheme } from "vitepress";

const enSidebar: DefaultTheme.Sidebar = [
  {
    text: "Getting Started",
    items: [
      { text: "Quick Start", link: "/vue/getting-started/quick-start" },
      { text: "Frameworks", link: "/vue/getting-started/frameworks" },
      { text: "Styling", link: "/vue/getting-started/styling" },
      { text: "Theming", link: "/vue/getting-started/theming" },
      { text: "Dark Mode", link: "/vue/getting-started/dark-mode" },
      { text: "Colors", link: "/vue/getting-started/colors" },
      { text: "Composition", link: "/vue/getting-started/composition" },
    ],
  },
  {
    text: "Buttons",
    items: [
      { text: "Button", link: "/vue/components/button" },
      { text: "ButtonGroup", link: "/vue/components/button-group" },
      { text: "CloseButton", link: "/vue/components/close-button" },
      { text: "ToggleButton", link: "/vue/components/toggle-button" },
      { text: "ToggleButtonGroup", link: "/vue/components/toggle-button-group" },
    ],
  },
  {
    text: "Data Display",
    items: [
      { text: "Badge", link: "/vue/components/badge" },
      { text: "Chip", link: "/vue/components/chip" },
    ],
  },
  {
    text: "Feedback",
    items: [
      { text: "Alert", link: "/vue/components/alert" },
      { text: "Skeleton", link: "/vue/components/skeleton" },
      { text: "Spinner", link: "/vue/components/spinner" },
    ],
  },
  {
    text: "Layout",
    items: [
      { text: "Card", link: "/vue/components/card" },
      { text: "Separator", link: "/vue/components/separator" },
      { text: "Surface", link: "/vue/components/surface" },
    ],
  },
  {
    text: "Media",
    items: [
      { text: "Avatar", link: "/vue/components/avatar" },
      { text: "AvatarGroup", link: "/vue/components/avatar-group" },
    ],
  },
  {
    text: "Navigation",
    items: [{ text: "Link", link: "/vue/components/link" }],
  },
  {
    text: "Typography",
    items: [
      { text: "Kbd", link: "/vue/components/kbd" },
      { text: "Typography", link: "/vue/components/typography" },
    ],
  },
  {
    text: "Utilities",
    items: [{ text: "ScrollShadow", link: "/vue/components/scroll-shadow" }],
  },
];

const zhSidebar: DefaultTheme.Sidebar = [
  {
    text: "入门",
    items: [
      { text: "快速开始", link: "/zh/vue/getting-started/quick-start" },
      { text: "框架集成", link: "/zh/vue/getting-started/frameworks" },
      { text: "样式", link: "/zh/vue/getting-started/styling" },
      { text: "主题", link: "/zh/vue/getting-started/theming" },
      { text: "暗色模式", link: "/zh/vue/getting-started/dark-mode" },
      { text: "颜色", link: "/zh/vue/getting-started/colors" },
      { text: "组合", link: "/zh/vue/getting-started/composition" },
    ],
  },
  {
    text: "按钮",
    items: [
      { text: "Button", link: "/zh/vue/components/button" },
      { text: "ButtonGroup", link: "/zh/vue/components/button-group" },
      { text: "CloseButton", link: "/zh/vue/components/close-button" },
      { text: "ToggleButton", link: "/zh/vue/components/toggle-button" },
      { text: "ToggleButtonGroup", link: "/zh/vue/components/toggle-button-group" },
    ],
  },
  {
    text: "数据展示",
    items: [
      { text: "Badge", link: "/zh/vue/components/badge" },
      { text: "Chip", link: "/zh/vue/components/chip" },
    ],
  },
  {
    text: "反馈",
    items: [
      { text: "Alert", link: "/zh/vue/components/alert" },
      { text: "Skeleton", link: "/zh/vue/components/skeleton" },
      { text: "Spinner", link: "/zh/vue/components/spinner" },
    ],
  },
  {
    text: "布局",
    items: [
      { text: "Card", link: "/zh/vue/components/card" },
      { text: "Separator", link: "/zh/vue/components/separator" },
      { text: "Surface", link: "/zh/vue/components/surface" },
    ],
  },
  {
    text: "媒体",
    items: [
      { text: "Avatar", link: "/zh/vue/components/avatar" },
      { text: "AvatarGroup", link: "/zh/vue/components/avatar-group" },
    ],
  },
  {
    text: "导航",
    items: [{ text: "Link", link: "/zh/vue/components/link" }],
  },
  {
    text: "排版",
    items: [
      { text: "Kbd", link: "/zh/vue/components/kbd" },
      { text: "Typography", link: "/zh/vue/components/typography" },
    ],
  },
  {
    text: "工具",
    items: [{ text: "ScrollShadow", link: "/zh/vue/components/scroll-shadow" }],
  },
];

export default defineConfig({
  title: "Hero UI Vue",
  description: "Vue 3 port of Hero UI v3, using official @heroui/styles",
  base: "/docs/",
  lang: "en-US",
  ignoreDeadLinks: true,
  lastUpdated: true,
  cleanUrls: true,
  locales: {
    root: {
      label: "English",
      lang: "en-US",
      themeConfig: {
        nav: [
          { text: "Getting Started", link: "/vue/getting-started/quick-start" },
          { text: "Components", link: "/vue/components/button" },
          { text: "Playground", link: "https://hero-ui-vue.vercel.app/" },
        ],
        sidebar: enSidebar,
        socialLinks: [
          { icon: "github", link: "https://github.com/wzc520pyfm/hero-ui-vue" },
        ],
        outline: { level: [2, 3] },
        search: { provider: "local" },
      },
    },
    zh: {
      label: "简体中文",
      lang: "zh-CN",
      themeConfig: {
        nav: [
          { text: "入门", link: "/zh/vue/getting-started/quick-start" },
          { text: "组件", link: "/zh/vue/components/button" },
          { text: "演练场", link: "https://hero-ui-vue.vercel.app/" },
        ],
        sidebar: zhSidebar,
        socialLinks: [
          { icon: "github", link: "https://github.com/wzc520pyfm/hero-ui-vue" },
        ],
        outline: { level: [2, 3], label: "本页大纲" },
        search: { provider: "local" },
        darkModeSwitchLabel: "主题",
        sidebarMenuLabel: "菜单",
        returnToTopLabel: "回到顶部",
        docFooter: { prev: "上一页", next: "下一页" },
      },
    },
  },
  vite: {
    optimizeDeps: {
      exclude: ["@hero-ui-vue/vue", "@hero-ui-vue/behavior"],
    },
    server: {
      fs: {
        allow: ["../../.."],
      },
    },
  },
});
