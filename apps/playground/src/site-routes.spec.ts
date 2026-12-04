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

  it("keeps open-source Vue CTAs local and surfaces official HeroUI products only as official products", () => {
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

  it("renders Products and Open Source blocks with Vue adaptation and official commercial links", () => {
    const wrapper = mount(HomePage);
    const text = wrapper.text();
    expect(text).toContain("Never start from scratch again.");
    expect(text).toContain("All you need to ship");
    expect(text).toContain("beautiful interfaces.");
    expect(text).toContain("Hero UI Vue");
    expect(text).toContain("HeroUI Pro");
    expect(text).toContain("HeroUI Agents");
    expect(text).toContain("HeroSpace");
    expect(text).toContain("One look,");
    expect(text).toContain("on the web.");
    expect(text).not.toContain("Trusted by teams");
    expect(text).not.toContain("Testimonials");
    expect(text).not.toContain("From the blog");
    expect(text).not.toContain("Built in the open");
    expect(wrapper.get("h1").text()).not.toContain("Playground");

    const html = wrapper.html();
    expect(wrapper.find("#products").exists()).toBe(true);
    expect(wrapper.find("#open-source").exists()).toBe(true);
    expect(html).toContain("hero-slot__layer");
    expect(html).toContain("#42b883");
    expect(html).toContain('stroke-width="19.631"');
    expect(html).toContain("mcp-diagram");
    expect(html).toContain("m-statement-line");
    expect(html).toContain("m-statement-muted");
    expect(html).toContain("https://heroui.com/img/textures/herospace-3840.webp");
    expect(html).toContain("https://heroui.com/img/textures/herospace-night-3840.webp");
    expect(html).toContain("https://heroui.com/img/textures/agents-night-3840.webp");
    expect(html).toContain("https://heroui.com/img/scenes/chat-message-3840.webp");
    expect(html).toContain("https://heroui.com/img/scenes/robot-chat-dark-3840.webp");
    expect(html).toContain("https://heroui.com/img/scenes/small-album-1-3840.webp");
    expect(html).toContain("https://heroui.com/img/scenes/northstar-3840.webp");
    expect(html).toContain("https://heroui.com/img/scenes/northstar-dark-3840.webp");
    expect(html).toContain("https://heroui.com/img/scenes/herospace-up-next-corner-3840.webp");
    expect(html).toContain("https://heroui.com/img/scenes/herospace-up-next-corner-dark-3840.webp");
    expect(html).toContain("How can Banking Copilot help?");
    expect(html).toContain("Eyes closed");
    expect(html).toContain("m-os-toolbar");
    expect(html).toContain("m-os-phone-status");
    expect(html).not.toContain("warm-dusk-3840.webp");
    expect(html).not.toContain("night-sky-3840.webp");

    const hrefs = wrapper.findAll("a").map((anchor) => anchor.attributes("href"));
    expect(hrefs).toContain(siteRoutes.playground);
    expect(hrefs).toContain(siteRoutes.components);
    expect(hrefs).toContain(siteRoutes.quickStart);
    expect(hrefs).toContain(siteRoutes.docsZh);
    expect(hrefs).toContain(siteRoutes.vueMcp);
    expect(hrefs).toContain(siteRoutes.vueSkills);
    expect(hrefs).toContain(officialLinks.pro);
    expect(hrefs).toContain(officialLinks.agentsAccess);
    expect(hrefs).toContain(officialLinks.heroSpace);
    expect(hrefs).toContain(officialLinks.nativeDocs);

    const browse = wrapper.findAll("a").filter((anchor) => anchor.text().includes("Browse components"));
    expect(browse.length).toBeGreaterThan(0);
    expect(browse.every((anchor) => anchor.attributes("href") === siteRoutes.components)).toBe(true);

    const proCta = wrapper.findAll("a").find((a) => a.text().includes("Explore HeroUI Pro"));
    expect(proCta?.attributes("href")).toBe(officialLinks.pro);
    const agentsCta = wrapper.findAll("a").find((a) => a.text().includes("Request access"));
    expect(agentsCta?.attributes("href")).toBe(officialLinks.agentsAccess);
    const heroSpaceCta = wrapper.findAll("a").find((a) => a.text().includes("Explore HeroSpace"));
    expect(heroSpaceCta?.attributes("href")).toBe(officialLinks.heroSpace);

    const close = wrapper.get("#close-heading").element.closest("section");
    const closeHrefs = [...(close?.querySelectorAll("a") ?? [])].map((anchor) => anchor.getAttribute("href"));
    expect(closeHrefs).toEqual([siteRoutes.components, siteRoutes.playground]);
  });
});
