<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { Description, Kbd, Label, SearchField } from "@hero-ui-vue/vue";

const value = ref("");
const inputRef = ref<{ $el?: HTMLElement } | HTMLElement | null>(null);

function resolveEl() {
  const el = inputRef.value as { $el?: HTMLElement } | HTMLElement | null;
  if (!el) return null;
  return (el as { $el?: HTMLElement }).$el ?? (el as HTMLElement);
}

function handleKeyDown(e: KeyboardEvent) {
  const node = resolveEl();
  if (e.shiftKey && e.key === "S" && !e.metaKey && !e.ctrlKey && !e.altKey) {
    e.preventDefault();
    node?.focus?.();
  }
  if (e.key === "Escape" && document.activeElement === node) {
    node?.blur?.();
  }
}

onMounted(() => window.addEventListener("keydown", handleKeyDown));
onBeforeUnmount(() => window.removeEventListener("keydown", handleKeyDown));
</script>
<template>
  <div class="flex flex-col gap-4">
    <div>
      <SearchField v-model="value" name="search">
        <Label>Search</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input ref="inputRef" class="w-[280px]" placeholder="Search..." />
          <SearchField.ClearButton />
        </SearchField.Group>
        <Description>Use keyboard shortcut to quickly focus this field</Description>
      </SearchField>
    </div>
    <div class="text-default-500 flex items-center gap-2 text-sm">
      <span>Press</span>
      <Kbd>
        <Kbd.Abbr key-value="shift" />
        <Kbd.Content>S</Kbd.Content>
      </Kbd>
      <span>to focus the search field</span>
    </div>
  </div>
</template>
