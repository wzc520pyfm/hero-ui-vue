import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, provide, ref } from "vue";
import { describe, expect, it } from "vitest";
import { fieldContextKey, type FieldContext } from "../field";
import { Description } from "./Description";

function FieldHost() {
  const ids = ref(new Set<string>());
  const Host = defineComponent({
    setup(_, { slots }) {
      provide(fieldContextKey, {
        registerDescription: (id: string) => {
          ids.value = new Set(ids.value).add(id);
          return () => {
            const next = new Set(ids.value);
            next.delete(id);
            ids.value = next;
          };
        },
      } as unknown as FieldContext);
      return () => slots.default?.();
    },
  });
  return { Host, ids };
}

describe("Description", () => {
  it("renders the official span, class, data-slot, and slot attribute", () => {
    const wrapper = mount(Description, { slots: { default: "Helper text" } });
    const el = wrapper.get("[data-slot='description']");
    expect(el.element.tagName.toLowerCase()).toBe("span");
    expect(el.classes()).toEqual(["description"]);
    expect(el.attributes("slot")).toBe("description");
    expect(el.attributes("id")).toBeUndefined();
    expect(el.text()).toBe("Helper text");
  });

  it("keeps an author id and merges extra classes", () => {
    const wrapper = mount(Description, {
      attrs: { id: "email-description", class: "leading-relaxed tracking-wide" },
      slots: { default: "Hi" },
    });
    const el = wrapper.get("span");
    expect(el.attributes("id")).toBe("email-description");
    expect(el.attributes("slot")).toBe("description");
    expect(el.classes()).toEqual(
      expect.arrayContaining(["description", "leading-relaxed", "tracking-wide"]),
    );
  });

  it("uses elementType, then as, to override the span host", () => {
    const byType = mount(Description, {
      props: { elementType: "p" },
      slots: { default: "Hi" },
    });
    expect(byType.element.tagName.toLowerCase()).toBe("p");
    expect(byType.attributes("data-slot")).toBe("description");

    const byAs = mount(Description, {
      props: { as: "div" },
      slots: { default: "Hi" },
    });
    expect(byAs.element.tagName.toLowerCase()).toBe("div");

    const typeWins = mount(Description, {
      props: { elementType: "p", as: "div" },
      slots: { default: "Hi" },
    });
    expect(typeWins.element.tagName.toLowerCase()).toBe("p");
  });

  it("registers its id with the field and drops it on unmount", async () => {
    const { Host, ids } = FieldHost();
    const wrapper = mount(
      defineComponent({
        components: { Host, Description },
        template: `<Host><Description>Helper</Description></Host>`,
      }),
    );
    await nextTick();
    const el = wrapper.get("[data-slot='description']");
    const id = el.attributes("id");
    expect(id).toBeTruthy();
    expect(el.element.tagName.toLowerCase()).toBe("span");
    expect([...ids.value]).toEqual([id]);

    wrapper.unmount();
    await nextTick();
    expect([...ids.value]).toEqual([]);
  });

  it("registers an author id instead of the generated one", async () => {
    const { Host, ids } = FieldHost();
    const wrapper = mount(
      defineComponent({
        components: { Host, Description },
        template: `<Host><Description id="password-description">At least 8 characters</Description></Host>`,
      }),
    );
    await nextTick();
    expect(wrapper.get("span").attributes("id")).toBe("password-description");
    expect([...ids.value]).toEqual(["password-description"]);
  });
});
