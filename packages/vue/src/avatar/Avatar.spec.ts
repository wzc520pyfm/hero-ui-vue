import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { describe, expect, it } from "vitest";
import { Avatar } from "./index";
import { AvatarGroup } from "../avatar-group";

describe("Avatar", () => {
  it("shows fallback content and official color/size/variant classes", () => {
    const wrapper = mount(Avatar, {
      props: { size: "lg", color: "accent", variant: "soft" },
      slots: {
        default: "<AvatarFallback>JD</AvatarFallback>",
      },
      global: { components: { AvatarFallback: Avatar.Fallback } },
    });
    const root = wrapper.get('[data-slot="avatar"]');
    expect(root.classes()).toEqual(
      expect.arrayContaining(["avatar", "avatar--lg", "avatar--soft"]),
    );
    const fallback = wrapper.get('[data-slot="avatar-fallback"]');
    expect(fallback.text()).toBe("JD");
    expect(fallback.classes()).toContain("avatar__fallback--accent");
  });

  it("hides fallback once the image has loaded", async () => {
    const wrapper = mount(Avatar, {
      slots: {
        default:
          '<AvatarImage src="https://example.com/a.jpg" alt="A" /><AvatarFallback>AA</AvatarFallback>',
      },
      global: { components: { AvatarImage: Avatar.Image, AvatarFallback: Avatar.Fallback } },
    });
    expect(wrapper.get('[data-slot="avatar-fallback"]').exists()).toBe(true);
    const img = wrapper.get('[data-slot="avatar-image"]');
    img.element.dispatchEvent(new Event("load"));
    await nextTick();
    expect(wrapper.find('[data-slot="avatar-fallback"]').exists()).toBe(false);
    expect(wrapper.get('[data-slot="avatar-image"]').attributes("hidden")).toBeUndefined();
  });
});

describe("AvatarGroup", () => {
  it("truncates with max and auto-counts remaining children", () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(AvatarGroup, { max: 2, size: "sm" }, () => [
            h(Avatar, () => h(Avatar.Fallback, () => "A")),
            h(Avatar, () => h(Avatar.Fallback, () => "B")),
            h(Avatar, () => h(Avatar.Fallback, () => "C")),
            h(Avatar, () => h(Avatar.Fallback, () => "D")),
          ]);
      },
    });
    const wrapper = mount(Host);
    const root = wrapper.get('[data-slot="avatar-group"]');
    expect(root.classes()).toEqual(
      expect.arrayContaining(["avatar-group", "avatar-group--clip"]),
    );
    const avatars = wrapper.findAll('[data-slot="avatar"]');
    const count = wrapper.get('[data-slot="avatar-group-count"]');
    expect(avatars).toHaveLength(2);
    expect(count.text()).toBe("+2");
    expect(count.classes()).toContain("avatar--sm");
  });

  it("keeps an explicit Count and ignores it when truncating", () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(AvatarGroup, { max: 1, isGrid: true }, () => [
            h(Avatar, () => h(Avatar.Fallback, () => "A")),
            h(Avatar, () => h(Avatar.Fallback, () => "B")),
            h(AvatarGroup.Count, () => "+9"),
          ]);
      },
    });
    const wrapper = mount(Host);
    expect(wrapper.get('[data-slot="avatar-group"]').classes()).toContain("avatar-group--grid");
    expect(wrapper.findAll('[data-slot="avatar"]')).toHaveLength(1);
    expect(wrapper.get('[data-slot="avatar-group-count"]').text()).toBe("+9");
  });
});
