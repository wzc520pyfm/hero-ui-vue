export function pageUrl(): string {
  if (typeof window === "undefined") return "";
  return window.location.href;
}

export function isComponentPath(path: string): boolean {
  return path.includes("/components/");
}

export function isSetupPath(path: string): boolean {
  return /\/vue\/?$/.test(path) || path.includes("/getting-started/quick-start");
}

/** Prompt behind Copy prompt. It names this Vue port and does not install React packages. */
export function buildPagePrompt(options: {
  title: string;
  url: string;
  path: string;
  isZh: boolean;
}): string {
  const { isZh, path, title, url } = options;
  if (isSetupPath(path)) {
    return isZh
      ? `这些说明面向 Hero UI Vue（本私有仓库的 Vue 3 移植，样式使用官方 @heroui/styles）。不要安装 @heroui/react 或 @heroui/react-mcp，它们面向 React。

- 从 npm 安装 @heroui/styles。
- 在本仓库内通过 workspace 依赖使用 @hero-ui-vue/vue。这个包保持 private / 0.0.0，不会发布到 npm。
- 先阅读 Vue 快速开始：${url}

组件 API 以本站页面为准。官方 React 文档只用于对照样式和意图，然后改成页面上的 Vue 映射（@press、v-model、as）。`
      : `These instructions are for Hero UI Vue, the Vue 3 port in this private repository. Styles come from official @heroui/styles. Do not install @heroui/react or @heroui/react-mcp; those target React.

- Install @heroui/styles from npm.
- Use @hero-ui-vue/vue as a workspace dependency inside this repository. The package stays private at 0.0.0 and is not published to npm.
- Read the Vue quick start before writing code: ${url}

Follow the Vue pages on this site. Use the official React docs only for styles and intent, then apply the Vue mappings on the page (@press, v-model, as).`;
  }

  const intro = isZh
    ? "我在使用 Hero UI Vue（Vue 3 移植，样式来自官方 @heroui/styles）。这不是 @heroui/react。"
    : "I'm building with Hero UI Vue, a Vue 3 port of Hero UI v3. Styles come from official @heroui/styles. This is not @heroui/react.";

  if (!isComponentPath(path)) {
    return isZh
      ? `${intro} 请帮我处理「${title}」。回答前先阅读这一页：${url}`
      : `${intro} Help me with "${title}". Read this page before you answer: ${url}`;
  }

  return isZh
    ? `${intro} 请帮我使用 ${title} 组件。

写代码前先阅读 Vue 文档：${url}

- 只使用该页列出的 props 和部件。
- 按页面上的 Vue 映射使用（@press、v-model、as），不要照搬 React 的 onPress / render。
- 用 Tailwind CSS class 和 HeroUI 主题变量来写样式。`
    : `${intro} Help me use the ${title} component.

Before writing code, read its Vue documentation: ${url}

- Use only the props and parts that page lists.
- Follow the Vue mappings on the page (@press, v-model, as) instead of React onPress / render.
- Style it with Tailwind CSS classes and HeroUI theme variables.`;
}

export function askQuery(question: string, url: string, isZh: boolean): string {
  const prompt = buildPagePrompt({ title: question, url, path: url, isZh: isZh });
  return isZh ? `${prompt}\n\n问题：${question}` : `${prompt}\n\nQuestion: ${question}`;
}

export function externalAskHref(kind: "chatgpt" | "claude", question: string): string {
  const params = new URLSearchParams(kind === "chatgpt" ? { hints: "search", q: question } : { q: question });
  const origin = kind === "chatgpt" ? "https://chatgpt.com/" : "https://claude.ai/new";
  return `${origin}?${params}`;
}
