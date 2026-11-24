export interface ChromeCopy {
  versionCurrent: string;
  versionVue: string;
  versionOfficialV3: string;
  versionOfficialV2: string;
  versionLabel: string;
  frameworkLabel: string;
  web: string;
  native: string;
  nativeTitle: string;
  nativeBody: string;
  nativeLink: string;
  searchPlaceholder: string;
  searchLoading: string;
  searchHint: string;
  searchEmpty: string;
  filters: { all: string; components: string; guides: string; pro: string };
  groups: { components: string; guides: string; suggested: string; pro: string };
  searchNavigate: string;
  searchOpen: string;
  searchAsk: string;
  askAi: string;
  closeMenu: string;
  askAiAbout: string;
  askDisclosure: string;
  copyPrompt: string;
  copied: string;
  copyPromptAria: string;
  copiedPromptAria: string;
  moreOptions: string;
  copyPage: string;
  copyPageDescription: string;
  viewMarkdown: string;
  viewMarkdownDescription: string;
  openChatGpt: string;
  openClaude: string;
  askExternal: string;
  mcpNote: string;
  resources: string;
  source: string;
  stylesSource: string;
  storybookTitle: string;
  proTitle: string;
  proBody: string;
  proCta: string;
  designTheme: string;
  editTheme: string;
  vibrant: string;
  vibrantDescription: string;
  modes: { dark: string; light: string; system: string };
  modeSwitch: (mode: string, next: string) => string;
  controlsShow: string;
  controlsHide: string;
  controlsLabel: string;
  reset: string;
  unset: string;
  status: { new: string; updated: string; preview: string };
  github: string;
  locale: string;
  proSearchTitle: string;
  proSearchBody: string;
}

const en: ChromeCopy = {
  versionCurrent: "This Vue port",
  versionVue: "Tracks HeroUI v3 styles",
  versionOfficialV3: "Official React v3",
  versionOfficialV2: "Official React v2",
  versionLabel: "Documentation version",
  frameworkLabel: "Documentation surface",
  web: "Web",
  native: "Native",
  nativeTitle: "No Vue Native surface",
  nativeBody:
    "This site documents the Vue web components only. HeroUI Native is a separate React Native product, and this port does not ship a Native version of it.",
  nativeLink: "Official HeroUI Native docs",
  searchPlaceholder: "What are you searching for?",
  searchLoading: "Loading search index…",
  searchHint: "Search pages and headings.",
  searchEmpty: "No results found",
  filters: { all: "All", components: "Components", guides: "Guides", pro: "Pro" },
  groups: { components: "Components", guides: "Guides", suggested: "Suggested", pro: "Pro" },
  searchNavigate: "Navigate",
  searchOpen: "Open",
  searchAsk: "Ask AI",
  askAi: "Ask AI",
  closeMenu: "Close",
  askAiAbout: "Ask AI about",
  askDisclosure:
    "This Vue docs site does not host the HeroUI docs agent. Copy a prompt, or open this page in ChatGPT or Claude.",
  copyPrompt: "Copy prompt",
  copied: "Copied",
  copyPromptAria: "Copy prompt to clipboard",
  copiedPromptAria: "Prompt copied to clipboard",
  moreOptions: "More options",
  copyPage: "Copy page",
  copyPageDescription: "Copy this Vue page as Markdown",
  viewMarkdown: "View as Markdown",
  viewMarkdownDescription: "Open this page's Markdown",
  openChatGpt: "Open in ChatGPT",
  openClaude: "Open in Claude",
  askExternal: "Ask about this page",
  mcpNote: "The official @heroui/react-mcp server documents React, so it is not offered here.",
  resources: "Resources",
  source: "Source",
  stylesSource: "Styles source",
  storybookTitle: "Official HeroUI React Storybook",
  proTitle: "Build faster with HeroUI Pro",
  proBody: "Components, templates & AI tooling",
  proCta: "Explore Pro",
  designTheme: "Design theme",
  editTheme: "Edit theme",
  vibrant: "Vibrant palette",
  vibrantDescription: "More saturated, less contrast",
  modes: { dark: "Dark", light: "Light", system: "System" },
  modeSwitch: (mode, next) => `${mode} mode. Switch to ${next.toLowerCase()} mode`,
  controlsShow: "Show controls",
  controlsHide: "Hide controls",
  controlsLabel: "Controls",
  reset: "Reset",
  unset: "Default",
  status: { new: "New", updated: "Updated", preview: "Preview" },
  github: "GitHub",
  locale: "Language",
  proSearchTitle: "HeroUI Pro components",
  proSearchBody: "This Vue port does not include Pro components. Opens the official React docs.",
};

const zh: ChromeCopy = {
  versionCurrent: "本 Vue 移植",
  versionVue: "对照 HeroUI v3 样式",
  versionOfficialV3: "官方 React v3",
  versionOfficialV2: "官方 React v2",
  versionLabel: "文档版本",
  frameworkLabel: "文档表面",
  web: "网页",
  native: "移动端",
  nativeTitle: "没有 Vue Native 表面",
  nativeBody:
    "本站只记录 Vue 网页组件。HeroUI Native 是独立的 React Native 产品，这个移植不提供对应的 Native 版本。",
  nativeLink: "官方 HeroUI Native 文档",
  searchPlaceholder: "你想搜索什么？",
  searchLoading: "正在加载搜索索引…",
  searchHint: "搜索页面和标题。",
  searchEmpty: "未找到结果",
  filters: { all: "全部", components: "组件", guides: "指南", pro: "Pro" },
  groups: { components: "组件", guides: "指南", suggested: "推荐", pro: "Pro" },
  searchNavigate: "导航",
  searchOpen: "打开",
  searchAsk: "询问 AI",
  askAi: "询问 AI",
  closeMenu: "关闭",
  askAiAbout: "询问 AI：",
  askDisclosure: "本 Vue 文档站不托管 HeroUI 文档助手。可以复制提示词，或在 ChatGPT / Claude 中打开本页。",
  copyPrompt: "复制提示词",
  copied: "已复制",
  copyPromptAria: "复制提示词到剪贴板",
  copiedPromptAria: "提示词已复制到剪贴板",
  moreOptions: "更多选项",
  copyPage: "复制页面",
  copyPageDescription: "以 Markdown 复制本 Vue 页面",
  viewMarkdown: "查看 Markdown",
  viewMarkdownDescription: "打开本页的 Markdown",
  openChatGpt: "在 ChatGPT 中打开",
  openClaude: "在 Claude 中打开",
  askExternal: "就此页面进行提问",
  mcpNote: "官方 @heroui/react-mcp 面向 React，因此这里不提供安装入口。",
  resources: "资源",
  source: "源代码",
  stylesSource: "样式源代码",
  storybookTitle: "官方 HeroUI React Storybook",
  proTitle: "使用 HeroUI Pro 更快构建",
  proBody: "组件、模板与 AI 工具",
  proCta: "探索 Pro",
  designTheme: "设计主题",
  editTheme: "编辑主题",
  vibrant: "鲜艳调色板",
  vibrantDescription: "更饱和，对比更低",
  modes: { dark: "深色", light: "浅色", system: "系统" },
  modeSwitch: (mode, next) => `${mode}模式。切换到${next}模式`,
  controlsShow: "显示控件",
  controlsHide: "隐藏控件",
  controlsLabel: "控件",
  reset: "重置",
  unset: "默认",
  status: { new: "新", updated: "更新", preview: "预览" },
  github: "GitHub",
  locale: "语言",
  proSearchTitle: "HeroUI Pro 组件",
  proSearchBody: "本 Vue 移植不包含 Pro 组件。将打开官方 React 文档。",
};

export function chromeCopy(isZh: boolean): ChromeCopy {
  return isZh ? zh : en;
}
