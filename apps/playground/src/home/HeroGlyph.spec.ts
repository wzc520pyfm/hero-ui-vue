import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import HeroGlyph from "./HeroGlyph.vue";
import HeroSection from "./HeroSection.vue";

/** Official Vue.js mark paths (outer green chevron, then inner navy chevron). */
const vueOuter =
  "M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z";
const vueInner =
  "M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z";

describe("slogan Vue glyph", () => {
  it("renders the official two-chevron Vue mark with the gradient fill", () => {
    const wrapper = mount(HeroGlyph, { props: { name: "vue", fill: "#42b883" } });
    const paths = wrapper.findAll("path");

    expect(paths).toHaveLength(3);
    expect(paths[0].attributes("d")).toBe(vueOuter);
    expect(paths[0].attributes("stroke")).toBe("none");
    expect(paths[1].attributes("d")).toBe(vueInner);
    expect(paths[1].attributes("stroke")).toBe("none");
    expect(paths[1].attributes("style")).toContain("#35495e");
    expect(paths[2].attributes("d")).toBe(vueOuter);
    expect(paths[2].attributes("fill")).toBe("none");
    // 19.631 * group scale 0.07641 = 1.5, the same viewBox stroke as the other glyphs.
    expect(paths[2].attributes("stroke-width")).toBe("19.631");
    expect(paths[2].attributes("vector-effect")).toBeUndefined();
    expect(paths[2].attributes("stroke")).toBeUndefined();
    expect(wrapper.get("g").attributes("stroke")).toBeUndefined();
    expect(wrapper.get("svg").attributes("stroke")).toBe("currentColor");
    expect(wrapper.get("svg").attributes("style")).toContain("#42b883");
  });

  it("shows the Vue mark first, before the atom, without dropping the other glyphs", () => {
    const wrapper = mount(HeroSection);
    const lines = wrapper.findAll(".hero-slot-line");
    const first = lines[0].findAll(".hero-slot__layer");
    const second = lines[1].findAll(".hero-slot__layer");

    expect(first).toHaveLength(8);
    expect(second).toHaveLength(8);
    expect(first[0].attributes("data-active")).toBe("true");
    expect(first[0].html()).toContain(vueInner);
    expect(first[0].html()).toContain("#42b883");
    expect(first[0].html()).toContain('stroke-width="19.631"');
    expect(first[1].html()).toContain('rx="9"');
    expect(first[1].attributes("data-active")).toBe("false");
    expect(first.map((layer) => layer.html()).join("")).toContain("M12 3v3");
    expect(second.map((layer) => layer.html()).join("")).not.toContain(vueInner);
    expect(second.map((layer) => layer.html()).join("")).toContain('width="13"');
  });

  it("crossfades from the Vue mark to the atom with the same slot advance", async () => {
    const wrapper = mount(HeroSection);
    const line = wrapper.findAll(".hero-slot-line")[0];
    const layers = () => line.findAll(".hero-slot__layer");

    expect(layers()[0].attributes("data-active")).toBe("true");
    expect(layers()[0].html()).toContain(vueInner);
    expect(layers()[1].attributes("data-active")).toBe("false");
    await line.get("button").trigger("click");
    expect(layers()[0].attributes("data-active")).toBe("false");
    expect(layers()[1].attributes("data-active")).toBe("true");
    expect(layers()[1].html()).toContain('rx="9"');
  });
});
