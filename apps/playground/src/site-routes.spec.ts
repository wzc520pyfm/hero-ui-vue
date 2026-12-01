import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import HomePage from "./home/HomePage.vue";
import {
  blogPosts,
  enterpriseHref,
  footerColumns,
  officialLinks,
  primaryNav,
  proShowcases,
  siteRoutes,
  vueCopyPrompt,
} from "./site-routes";

const repoRoot = process.cwd();
const playgroundRoot = resolve(repoRoot, "apps/playground");

describe("site routes", () => {
  it("serves the marketing homepage at / and the gallery at /playground", () => {
    expect(siteRoutes.home).toBe("/");
    expect(siteRoutes.playground).toBe("/playground");
    expect(siteRoutes.playground).not.toBe(siteRoutes.home);
    expect(siteRoutes.docsVue.startsWith("/docs/vue/")).toBe(true);
    expect(siteRoutes.docsZh.startsWith("/docs/zh/vue/")).toBe(true);
  });

  it("points the open-source surface at this site and commercial CTAs at the official products", () => {
    const local = [siteRoutes.quickStart, siteRoutes.components, siteRoutes.playground, siteRoutes.docsZh];
    for (const href of local) expect(href.startsWith("https://heroui.com")).toBe(false);

    expect(officialLinks.pro.startsWith("https://heroui.pro")).toBe(true);
    expect(officialLinks.agents.startsWith("https://heroui.pro")).toBe(true);
    expect(officialLinks.agentsAccess.startsWith("https://heroui.pro")).toBe(true);
    expect(officialLinks.heroSpace.startsWith("https://herospace.ai")).toBe(true);
    expect(officialLinks.heroSpaceAccess.startsWith("https://herospace.ai")).toBe(true);
    expect(enterpriseHref).toBe(officialLinks.enterprise);
    expect(vueCopyPrompt).toContain("Vue 3");
    expect(vueCopyPrompt.toLowerCase()).toContain("do not install @heroui/react");
    expect(proShowcases.every((item) => item.href.startsWith("https://heroui.pro"))).toBe(true);
    expect(blogPosts.every((post) => post.href.startsWith("https://heroui.com/blog"))).toBe(true);
  });

  it("keeps a playground link in the header and a Vue docs column in the footer", () => {
    const resources = primaryNav.find((group) => group.id === "resources");
    expect(resources?.items.some((item) => item.href === siteRoutes.playground)).toBe(true);
    const vueColumn = footerColumns.find((column) => column.title === "HeroUI Vue");
    expect(vueColumn?.links.map((link) => link.href)).toEqual(
      expect.arrayContaining([siteRoutes.quickStart, siteRoutes.components, siteRoutes.playground, siteRoutes.docsZh]),
    );
  });

  it("maps Vite entries and Vercel rewrites without sending / or /docs at the playground", () => {
    const homeHtml = readFileSync(resolve(playgroundRoot, "index.html"), "utf8");
    const playgroundHtml = readFileSync(resolve(playgroundRoot, "playground/index.html"), "utf8");
    const vercel = JSON.parse(readFileSync(resolve(repoRoot, "vercel.json"), "utf8")) as {
      outputDirectory: string;
      rewrites: Array<{ source: string; destination: string }>;
    };

    expect(homeHtml).toContain("/src/home-main.ts");
    expect(homeHtml).not.toContain("/src/main.ts");
    expect(playgroundHtml).toContain("/src/main.ts");
    expect(vercel.outputDirectory).toBe("apps/playground/dist");

    const sources = vercel.rewrites.map((rule) => rule.source);
    expect(sources).toContain("/playground");
    expect(sources).toContain("/playground/");
    expect(sources).toContain("/docs");
    expect(sources).toContain("/docs/:path*");
    expect(vercel.rewrites.find((rule) => rule.source === "/playground")?.destination).toBe(
      "/playground/index.html",
    );
    expect(vercel.rewrites.some((rule) => rule.source === "/" || rule.destination === "/index.html")).toBe(false);
  });
});

describe("marketing homepage", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  });

  it("renders the official tagline, Vue docs, the playground, and official commercial destinations", () => {
    const wrapper = mount(HomePage);
    const text = wrapper.text();
    expect(text).toContain("Never start from scratch again.");
    expect(text).toContain("Hero UI Vue");
    expect(wrapper.get("h1").text()).not.toContain("Playground");

    const hrefs = wrapper.findAll("a").map((anchor) => anchor.attributes("href"));
    expect(hrefs).toContain(siteRoutes.playground);
    expect(hrefs).toContain(siteRoutes.components);
    expect(hrefs).toContain(siteRoutes.quickStart);
    expect(hrefs).toContain(siteRoutes.docsZh);
    expect(hrefs).toContain(officialLinks.pro);
    expect(hrefs).toContain(officialLinks.agentsAccess);
    expect(hrefs).toContain(officialLinks.heroSpace);
    const browse = wrapper.findAll("a").filter((anchor) => anchor.text().includes("Browse components"));
    expect(browse.length).toBeGreaterThan(0);
    expect(browse.every((anchor) => anchor.attributes("href") === siteRoutes.components)).toBe(true);
  });
});
