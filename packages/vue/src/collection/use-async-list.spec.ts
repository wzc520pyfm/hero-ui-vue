import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import { describe, expect, it } from "vitest";
import { useAsyncList } from "./use-async-list";

describe("useAsyncList", () => {
  it("loads the first page, appends on loadMore, and replaces items when the filter changes", async () => {
    const calls: Array<{ cursor?: string; filterText: string }> = [];
    const Comp = defineComponent({
      setup() {
        const list = useAsyncList<{ name: string }, string>({
          async load({ cursor, filterText, signal }) {
            calls.push({ cursor, filterText });
            await Promise.resolve();
            if (signal.aborted) return { items: [] };
            if (filterText) return { items: [{ name: filterText }] };
            if (!cursor) return { items: [{ name: "bulbasaur" }], cursor: "page-2" };
            return { items: [{ name: "ivysaur" }] };
          },
        });
        return { list };
      },
      template: `<div>{{ list.loadingState }}:{{ list.items.map((item) => item.name).join(",") }}</div>`,
    });
    const wrapper = mount(Comp);
    await flushPromises();
    await nextTick();
    expect(wrapper.text()).toContain("idle:bulbasaur");
    const list = (wrapper.vm as unknown as { list: { loadMore: () => void; setFilterText: (value: string) => void; isLoading: boolean } }).list;
    list.loadMore();
    await flushPromises();
    expect(wrapper.text()).toContain("bulbasaur,ivysaur");
    expect(calls[1]?.cursor).toBe("page-2");
    list.setFilterText("pikachu");
    await flushPromises();
    expect(wrapper.text()).toContain("idle:pikachu");
    expect(wrapper.text()).not.toContain("bulbasaur");
    wrapper.unmount();
  });

  it("ignores an aborted load and records a real failure", async () => {
    let rejectFirst: ((reason?: unknown) => void) | undefined;
    const Comp = defineComponent({
      setup() {
        const list = useAsyncList<{ name: string }>({
          load({ filterText, signal }) {
            if (!filterText) {
              return new Promise((_resolve, reject) => {
                rejectFirst = reject;
                signal.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")));
              });
            }
            return Promise.reject(new Error("offline"));
          },
        });
        return { list };
      },
      template: `<div>{{ list.loadingState }}:{{ list.error?.message }}</div>`,
    });
    const wrapper = mount(Comp);
    const list = (wrapper.vm as unknown as { list: { setFilterText: (value: string) => void } }).list;
    list.setFilterText("x");
    rejectFirst?.(new DOMException("aborted", "AbortError"));
    await flushPromises();
    expect(wrapper.text()).toContain("error:offline");
    wrapper.unmount();
  });
});
