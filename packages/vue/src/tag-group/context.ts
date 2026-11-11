import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { Key, Selection, SelectionMode } from "../selection/keys";
import type { TagVariants } from "@heroui/styles";

export type TagSize = NonNullable<TagVariants["size"]>;
export type TagVariant = NonNullable<TagVariants["variant"]>;

export type TagGroupContext = {
  slots: ReturnType<typeof import("@heroui/styles").tagGroupVariants>;
  size: ComputedRef<TagSize | undefined>;
  variant: ComputedRef<TagVariant | undefined>;
  selectionMode: ComputedRef<SelectionMode>;
  isDisabled: ComputedRef<boolean>;
  disabledKeys: ComputedRef<Set<Key>>;
  selectedKeys: Ref<Selection>;
  allowsRemoving: ComputedRef<boolean>;
  isSelected: (key: Key) => boolean;
  isTagDisabled: (key: Key) => boolean;
  select: (key: Key) => void;
  remove: (key: Key) => void;
  register: (item: { key: Key; el: HTMLElement | null; disabled: boolean; textValue: string }) => () => void;
  focusedKey: Ref<Key | null>;
  focusTag: (key: Key) => void;
};

export const tagGroupContextKey = Symbol("hero-ui-vue-tag-group") as InjectionKey<TagGroupContext>;

export const tagRemoveContextKey = Symbol("hero-ui-vue-tag-remove") as InjectionKey<() => void>;

export const tagContextKey = Symbol("hero-ui-vue-tag") as InjectionKey<{
  slots: ReturnType<typeof import("@heroui/styles").tagVariants>;
}>;
