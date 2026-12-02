import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import HomePage from "./home/HomePage.vue";
import {
  enterpriseHref,
  footerColumns,
  officialLinks,
  primaryNav,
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

  it("points open-source CTAs at this site and leaves Pro, Agents, and HeroSpace out of the nav", () => {
    const local = [siteRoutes.quickStart, siteRoutes.components, siteRoutes.playground, siteRoutes.docsZh, siteRoutes.vueMcp, siteRoutes.vueSkills];
    for (const href of local) expect(href.startsWith("http")).toBe(false);

    const titles = primaryNav.flatMap((group) => group.items.map((item) => item.title));
    expect(titles).toContain("HeroUI Vue");
    expect(titles).not.toContain("HeroUI Pro");
    expect(titles).not.toContain("HeroUI Agents");
    expect(titles).not.toContain("HeroSpace");
    expect(titles).not.toContain("Blog");

    const columns = footerColumns.map((column) => column.title);
    expect(columns).not.toContain("HeroUI Pro");
    expect(columns).not.toContain("HeroUI Agents");
    const agentColumn = footerColumns.find((column) => column.title === "For coding agents");
    expect(agentColumn?.links.map((link) => link.href)).toEqual([siteRoutes.vueMcp, siteRoutes.vueSkills]);
    expect(enterpriseHref).toBe(officialLinks.enterprise);
    expect(vueCopyPrompt).toContain("Vue 3");
    expect(vueCopyPrompt.toLowerCase()).toContain("do not install @heroui/react");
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

    expect(homeHtml).toContain('class="dark"');
    expect(homeHtml).toContain('let mode = "dark"');
    expect(homeHtml).not.toMatch(/from ["']\/img\//);
    expect(homeHtml).not.toMatch(/from ["']\/images\//);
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

  it("renders the Vue homepage without commercial, logo, community, testimonial, or blog modules", () => {
    const wrapper = mount(HomePage);
    const text = wrapper.text();
    expect(text).toContain("Never start from scratch again.");
    expect(text).toContain("Hero UI Vue");
    expect(text).not.toContain("Trusted by teams");
    expect(text).not.toContain("HeroUI Pro");
    expect(text).not.toContain("HeroUI Agents");
    expect(text).not.toContain("HeroSpace");
    expect(text).not.toContain("Testimonials");
    expect(text).not.toContain("From the blog");
    expect(text).not.toContain("Built in the open");
    expect(wrapper.get("h1").text()).not.toContain("Playground");

    const html = wrapper.html();
    expect(html).toContain("hero-slot__layer");
    expect(html).toContain('rx="9"');
    expect(html).toContain('width="13"');
    expect(html).toContain("#42b883");
    expect(html).toContain("H52.346l78.526 136.01L209.398.001z");
    expect(html).toContain("mcp-diagram");
    expect(html).not.toMatch(/from ["']\/images\//);
    expect(html).not.toMatch(/from ["']\/img\//);

    const hrefs = wrapper.findAll("a").map((anchor) => anchor.attributes("href"));
    expect(hrefs).toContain(siteRoutes.playground);
    expect(hrefs).toContain(siteRoutes.components);
    expect(hrefs).toContain(siteRoutes.quickStart);
    expect(hrefs).toContain(siteRoutes.docsZh);
    expect(hrefs).toContain(siteRoutes.vueMcp);
    expect(hrefs).toContain(siteRoutes.vueSkills);
    expect(hrefs).not.toContain(officialLinks.pro);
    expect(hrefs).not.toContain(officialLinks.agents);
    expect(hrefs).not.toContain(officialLinks.agentsAccess);
    expect(hrefs).not.toContain(officialLinks.heroSpace);
    expect(hrefs).not.toContain(officialLinks.heroSpaceAccess);
    expect(hrefs.some((href) => href?.includes("herospace.ai"))).toBe(false);
    const browse = wrapper.findAll("a").filter((anchor) => anchor.text().includes("Browse components"));
    expect(browse.length).toBeGreaterThan(0);
    expect(browse.every((anchor) => anchor.attributes("href") === siteRoutes.components)).toBe(true);

    const close = wrapper.get("#close-heading").element.closest("section");
    const closeHrefs = [...(close?.querySelectorAll("a") ?? [])].map((anchor) => anchor.getAttribute("href"));
    expect(closeHrefs).toEqual([siteRoutes.components, siteRoutes.playground]);
  });
});
