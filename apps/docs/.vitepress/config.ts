import { defineConfig, type DefaultTheme } from "vitepress";
import { appearanceBootScript } from "./theme/chrome/boot-script";
import { docsDarkTheme, docsLightTheme } from "./theme/chrome/docs-shiki-theme";
import { tableScrollPlugin } from "./markdown/table-scroll";
import { tocMarkerPlugin } from "./markdown/toc-marker";

const enSidebar: DefaultTheme.Sidebar = [
  {
    text: "Getting Started",
    items: [
      {
        text: "Overview",
        collapsed: false,
        items: [
          { text: "Introduction", link: "/vue/" },
          { text: "Quick Start", link: "/vue/getting-started/quick-start" },
          { text: "Design Principles", link: "/vue/getting-started/design-principles" },
          { text: "Frameworks", link: "/vue/getting-started/frameworks" },
          { text: "CLI", link: "/vue/getting-started/cli" },
        ],
      },
      {
        text: "Handbook",
        collapsed: false,
        items: [
          { text: "Colors", link: "/vue/getting-started/colors" },
          { text: "Theming", link: "/vue/getting-started/theming" },
          { text: "Dark Mode", link: "/vue/getting-started/dark-mode" },
          { text: "Styling", link: "/vue/getting-started/styling" },
          { text: "Animation", link: "/vue/getting-started/animation" },
          { text: "Composition", link: "/vue/getting-started/composition" },
        ],
      },
      {
        text: "UI for Agents",
        collapsed: false,
        items: [
          { text: "LLMs.txt", link: "/vue/getting-started/llms-txt" },
          { text: "MCP Server", link: "/vue/getting-started/mcp-server" },
          { text: "Agent Skills", link: "/vue/getting-started/agent-skills" },
          { text: "AGENTS.md", link: "/vue/getting-started/agents-md" },
          { text: "DESIGN.md", link: "/vue/getting-started/design-md" },
        ],
      },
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
      { text: "Table", link: "/vue/components/table" },
    ],
  },
  {
    text: "Feedback",
    items: [
      { text: "Alert", link: "/vue/components/alert" },
      { text: "Meter", link: "/vue/components/meter" },
      { text: "ProgressBar", link: "/vue/components/progress-bar" },
      { text: "ProgressCircle", link: "/vue/components/progress-circle" },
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
      { text: "Toolbar", link: "/vue/components/toolbar" },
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
    items: [
      { text: "Link", link: "/vue/components/link" },
      { text: "Disclosure", link: "/vue/components/disclosure" },
      { text: "DisclosureGroup", link: "/vue/components/disclosure-group" },
      { text: "Accordion", link: "/vue/components/accordion" },
      { text: "Tabs", link: "/vue/components/tabs" },
      { text: "Breadcrumbs", link: "/vue/components/breadcrumbs" },
      { text: "Pagination", link: "/vue/components/pagination" },
    ],
  },
  {
    text: "Collections",
    items: [
      { text: "ListBox", link: "/vue/components/list-box" },
      { text: "TagGroup", link: "/vue/components/tag-group" },
      { text: "Select", link: "/vue/components/select" },
      { text: "ComboBox", link: "/vue/components/combo-box" },
      { text: "Autocomplete", link: "/vue/components/autocomplete" },
      { text: "Dropdown", link: "/vue/components/dropdown" },
    ],
  },
  {
    text: "Date and Time",
    items: [
      { text: "Calendar", link: "/vue/components/calendar" },
      { text: "RangeCalendar", link: "/vue/components/range-calendar" },
      { text: "DateField", link: "/vue/components/date-field" },
      { text: "TimeField", link: "/vue/components/time-field" },
      { text: "DatePicker", link: "/vue/components/date-picker" },
      { text: "DateRangePicker", link: "/vue/components/date-range-picker" },
    ],
  },
  {
    text: "Colors",
    items: [
      { text: "ColorArea", link: "/vue/components/color-area" },
      { text: "ColorField", link: "/vue/components/color-field" },
      { text: "ColorPicker", link: "/vue/components/color-picker" },
      { text: "ColorSlider", link: "/vue/components/color-slider" },
      { text: "ColorSwatch", link: "/vue/components/color-swatch" },
      { text: "ColorSwatchPicker", link: "/vue/components/color-swatch-picker" },
    ],
  },
  {
    text: "Overlays",
    items: [
      { text: "AlertDialog", link: "/vue/components/alert-dialog" },
      { text: "Drawer", link: "/vue/components/drawer" },
      { text: "Modal", link: "/vue/components/modal" },
      { text: "Popover", link: "/vue/components/popover" },
      { text: "Sheet", link: "/vue/components/sheet" },
      { text: "Toast", link: "/vue/components/toast" },
      { text: "Tooltip", link: "/vue/components/tooltip" },
    ],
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
  {
    text: "Forms",
    items: [
      { text: "Form", link: "/vue/components/form" },
      { text: "Fieldset", link: "/vue/components/fieldset" },
      { text: "Label", link: "/vue/components/label" },
      { text: "Description", link: "/vue/components/description" },
      { text: "ErrorMessage", link: "/vue/components/error-message" },
      { text: "FieldError", link: "/vue/components/field-error" },
      { text: "TextField", link: "/vue/components/text-field" },
      { text: "Input", link: "/vue/components/input" },
      { text: "TextArea", link: "/vue/components/text-area" },
      { text: "InputGroup", link: "/vue/components/input-group" },
      { text: "SearchField", link: "/vue/components/search-field" },
      { text: "NumberField", link: "/vue/components/number-field" },
      { text: "InputOTP", link: "/vue/components/input-otp" },
      { text: "Checkbox", link: "/vue/components/checkbox" },
      { text: "CheckboxGroup", link: "/vue/components/checkbox-group" },
      { text: "RadioGroup", link: "/vue/components/radio-group" },
    ],
  },
  {
    text: "Controls",
    items: [
      { text: "Switch", link: "/vue/components/switch" },
      { text: "Slider", link: "/vue/components/slider" },
    ],
  },
];

const zhSidebar: DefaultTheme.Sidebar = [
  {
    text: "入门",
    items: [
      {
        text: "概述",
        collapsed: false,
        items: [
          { text: "介绍", link: "/zh/vue/" },
          { text: "快速开始", link: "/zh/vue/getting-started/quick-start" },
          { text: "设计原则", link: "/zh/vue/getting-started/design-principles" },
          { text: "框架集成", link: "/zh/vue/getting-started/frameworks" },
          { text: "命令行", link: "/zh/vue/getting-started/cli" },
        ],
      },
      {
        text: "手册",
        collapsed: false,
        items: [
          { text: "颜色", link: "/zh/vue/getting-started/colors" },
          { text: "主题", link: "/zh/vue/getting-started/theming" },
          { text: "暗色模式", link: "/zh/vue/getting-started/dark-mode" },
          { text: "样式", link: "/zh/vue/getting-started/styling" },
          { text: "动画", link: "/zh/vue/getting-started/animation" },
          { text: "组合", link: "/zh/vue/getting-started/composition" },
        ],
      },
      {
        text: "代理用户界面",
        collapsed: false,
        items: [
          { text: "LLMs.txt", link: "/zh/vue/getting-started/llms-txt" },
          { text: "MCP 服务器", link: "/zh/vue/getting-started/mcp-server" },
          { text: "Agent Skills", link: "/zh/vue/getting-started/agent-skills" },
          { text: "AGENTS.md", link: "/zh/vue/getting-started/agents-md" },
          { text: "DESIGN.md", link: "/zh/vue/getting-started/design-md" },
        ],
      },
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
      { text: "Table", link: "/zh/vue/components/table" },
    ],
  },
  {
    text: "反馈",
    items: [
      { text: "Alert", link: "/zh/vue/components/alert" },
      { text: "Meter", link: "/zh/vue/components/meter" },
      { text: "ProgressBar", link: "/zh/vue/components/progress-bar" },
      { text: "ProgressCircle", link: "/zh/vue/components/progress-circle" },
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
      { text: "Toolbar", link: "/zh/vue/components/toolbar" },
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
    items: [
      { text: "Link", link: "/zh/vue/components/link" },
      { text: "Disclosure", link: "/zh/vue/components/disclosure" },
      { text: "DisclosureGroup", link: "/zh/vue/components/disclosure-group" },
      { text: "Accordion", link: "/zh/vue/components/accordion" },
      { text: "Tabs", link: "/zh/vue/components/tabs" },
      { text: "Breadcrumbs", link: "/zh/vue/components/breadcrumbs" },
      { text: "Pagination", link: "/zh/vue/components/pagination" },
    ],
  },
  {
    text: "集合与选择",
    items: [
      { text: "ListBox", link: "/zh/vue/components/list-box" },
      { text: "TagGroup", link: "/zh/vue/components/tag-group" },
      { text: "Select", link: "/zh/vue/components/select" },
      { text: "ComboBox", link: "/zh/vue/components/combo-box" },
      { text: "Autocomplete", link: "/zh/vue/components/autocomplete" },
      { text: "Dropdown", link: "/zh/vue/components/dropdown" },
    ],
  },
  {
    text: "日期与时间",
    items: [
      { text: "Calendar", link: "/zh/vue/components/calendar" },
      { text: "RangeCalendar", link: "/zh/vue/components/range-calendar" },
      { text: "DateField", link: "/zh/vue/components/date-field" },
      { text: "TimeField", link: "/zh/vue/components/time-field" },
      { text: "DatePicker", link: "/zh/vue/components/date-picker" },
      { text: "DateRangePicker", link: "/zh/vue/components/date-range-picker" },
    ],
  },
  {
    text: "颜色",
    items: [
      { text: "ColorArea", link: "/zh/vue/components/color-area" },
      { text: "ColorField", link: "/zh/vue/components/color-field" },
      { text: "ColorPicker", link: "/zh/vue/components/color-picker" },
      { text: "ColorSlider", link: "/zh/vue/components/color-slider" },
      { text: "ColorSwatch", link: "/zh/vue/components/color-swatch" },
      { text: "ColorSwatchPicker", link: "/zh/vue/components/color-swatch-picker" },
    ],
  },
  {
    text: "浮层",
    items: [
      { text: "AlertDialog", link: "/zh/vue/components/alert-dialog" },
      { text: "Drawer", link: "/zh/vue/components/drawer" },
      { text: "Modal", link: "/zh/vue/components/modal" },
      { text: "Popover", link: "/zh/vue/components/popover" },
      { text: "Sheet", link: "/zh/vue/components/sheet" },
      { text: "Toast", link: "/zh/vue/components/toast" },
      { text: "Tooltip", link: "/zh/vue/components/tooltip" },
    ],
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
  {
    text: "表单",
    items: [
      { text: "Form", link: "/zh/vue/components/form" },
      { text: "Fieldset", link: "/zh/vue/components/fieldset" },
      { text: "Label", link: "/zh/vue/components/label" },
      { text: "Description", link: "/zh/vue/components/description" },
      { text: "ErrorMessage", link: "/zh/vue/components/error-message" },
      { text: "FieldError", link: "/zh/vue/components/field-error" },
      { text: "TextField", link: "/zh/vue/components/text-field" },
      { text: "Input", link: "/zh/vue/components/input" },
      { text: "TextArea", link: "/zh/vue/components/text-area" },
      { text: "InputGroup", link: "/zh/vue/components/input-group" },
      { text: "SearchField", link: "/zh/vue/components/search-field" },
      { text: "NumberField", link: "/zh/vue/components/number-field" },
      { text: "InputOTP", link: "/zh/vue/components/input-otp" },
      { text: "Checkbox", link: "/zh/vue/components/checkbox" },
      { text: "CheckboxGroup", link: "/zh/vue/components/checkbox-group" },
      { text: "RadioGroup", link: "/zh/vue/components/radio-group" },
    ],
  },
  {
    text: "控件",
    items: [
      { text: "Switch", link: "/zh/vue/components/switch" },
      { text: "Slider", link: "/zh/vue/components/slider" },
    ],
  },
];

export default defineConfig({
  title: "Hero UI Vue",
  description: "Vue 3 port of Hero UI v3, using official @heroui/styles",
  base: "/docs/",
  lang: "en-US",
  head: [["script", {}, appearanceBootScript]],
  markdown: {
    // Same muted palette as the live HeroUI docs highlighter (not GitHub's theme).
    theme: { light: docsLightTheme, dark: docsDarkTheme },
    config(md) {
      tocMarkerPlugin(md);
      tableScrollPlugin(md);
    },
  },
  ignoreDeadLinks: true,
  lastUpdated: true,
  cleanUrls: true,
  // The local search index plugin (vitepress:local-search) checks the site-level
  // themeConfig when generating @localSearchIndex payloads; without this the
  // generated indexes are empty `{}`. Locale themeConfigs keep their own entries.
  themeConfig: {
    search: { provider: "local" },
  },
  locales: {
    root: {
      label: "English",
      lang: "en-US",
      themeConfig: {
        nav: [
          { text: "Getting Started", link: "/vue/getting-started/quick-start" },
          { text: "Components", link: "/vue/components/button" },
          { text: "Playground", link: "https://hero-ui-vue.vercel.app/playground" },
        ],
        sidebar: enSidebar,
        socialLinks: [
          { icon: "github", link: "https://github.com/wzc520pyfm/hero-ui-vue" },
        ],
        outline: { level: [2, 3], label: "On this page" },
        docFooter: { prev: "Previous", next: "Next" },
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
          { text: "演练场", link: "https://hero-ui-vue.vercel.app/playground" },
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
