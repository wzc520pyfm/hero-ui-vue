import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("vitepress", async () => {
  const { ref } = await import("vue");
  return { useData: () => ({ lang: ref("en-US") }) };
});

import Demo from "./Demo.vue";

async function mountedDemo() {
  const wrapper = mount(Demo, { props: { name: "button/RippleEffect" }, attachTo: document.body });
  await flushPromises();
  await vi.waitFor(() => {
    expect(wrapper.get(".hero-demo__copy").exists()).toBe(true);
  });
  return wrapper;
}

describe("Demo copy", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.body.innerHTML = "";
  });

  it("shows copied only when clipboard write succeeds", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const wrapper = await mountedDemo();
    await wrapper.get(".hero-demo__copy").trigger("click");
    await flushPromises();
    expect(wrapper.get(".hero-demo__copy").attributes("aria-label")).toBe("Copied");
    wrapper.unmount();
  });

  it("shows copied when the execCommand fallback returns true", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    document.execCommand = vi.fn(() => true);
    const wrapper = await mountedDemo();
    await wrapper.get(".hero-demo__copy").trigger("click");
    await flushPromises();
    expect(document.execCommand).toHaveBeenCalledWith("copy");
    expect(wrapper.get(".hero-demo__copy").attributes("aria-label")).toBe("Copied");
    wrapper.unmount();
  });

  it("does not show copied when both clipboard paths fail", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    document.execCommand = vi.fn(() => false);
    const wrapper = await mountedDemo();
    await wrapper.get(".hero-demo__copy").trigger("click");
    await flushPromises();
    expect(wrapper.get(".hero-demo__copy").attributes("aria-label")).toBe("Copy");

    document.execCommand = vi.fn(() => {
      throw new Error("unsupported");
    });
    await wrapper.get(".hero-demo__copy").trigger("click");
    await flushPromises();
    expect(wrapper.get(".hero-demo__copy").attributes("aria-label")).toBe("Copy");
    wrapper.unmount();
  });

  it("writes the selected prop into the printed source", async () => {
    const wrapper = mount(Demo, { props: { name: "button/Basic" }, attachTo: document.body });
    await flushPromises();
    await vi.waitFor(() => {
      expect(wrapper.get(".hero-demo__copy").exists()).toBe(true);
    });
    await wrapper.get(".docs-demo-controls-toggle").trigger("click");
    await wrapper.get("select[aria-label='variant']").setValue("secondary");
    await flushPromises();
    expect(wrapper.get(".hero-demo__code").text()).toContain('variant="secondary"');
    wrapper.unmount();
  });

  it("clears the copied timer on unmount", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const clear = vi.spyOn(window, "clearTimeout");
    const wrapper = await mountedDemo();
    await wrapper.get(".hero-demo__copy").trigger("click");
    await flushPromises();
    expect(wrapper.get(".hero-demo__copy").attributes("aria-label")).toBe("Copied");
    const before = clear.mock.calls.length;
    wrapper.unmount();
    expect(clear.mock.calls.length).toBeGreaterThan(before);
  });
});
