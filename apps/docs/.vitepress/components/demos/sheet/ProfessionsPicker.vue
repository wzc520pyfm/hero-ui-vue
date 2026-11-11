<script setup lang="ts">
import { computed, ref } from "vue";
import { Button, Input, Label, SearchField, Sheet } from "@hero-ui-vue/vue";

const professions = [
  "Accountants and Auditors",
  "Actors",
  "Actuaries",
  "Architects",
  "Chefs and Head Cooks",
  "Civil Engineers",
  "Computer Programmers",
  "Designers",
  "Doctors",
  "Editors",
  "Graphic Designers",
  "Nurses",
  "Photographers",
  "Teachers",
  "Writers",
];
const query = ref("");
const selected = ref<string[]>([]);
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return professions;
  return professions.filter((item) => item.toLowerCase().includes(q));
});

function toggle(name: string) {
  selected.value = selected.value.includes(name)
    ? selected.value.filter((item) => item !== name)
    : [...selected.value, name];
}
</script>
<template>
  <Sheet>
    <Sheet.Trigger>
      <Button variant="secondary">Choose professions</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Heading>Professions</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body class="flex flex-col gap-3">
            <p class="text-sm text-muted">
              Official demo uses ListBox, Virtualizer, EmptyState, and (in some revisions) TagGroup.
              Those components are not in this batch, so this example is rewritten with
              SearchField and a simple selectable list.
            </p>
            <SearchField v-model="query" class="w-full" name="profession-search">
              <Label>Search</Label>
              <Input placeholder="Search professions" />
            </SearchField>
            <ul class="flex flex-col gap-1">
              <li v-for="name in filtered" :key="name">
                <Button
                  class="w-full justify-start"
                  :variant="selected.includes(name) ? 'primary' : 'secondary'"
                  size="sm"
                  @press="toggle(name)"
                >
                  {{ name }}
                </Button>
              </li>
              <li v-if="filtered.length === 0" class="px-2 py-4 text-sm text-muted">No matches.</li>
            </ul>
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close>
              <Button class="w-full">Done ({{ selected.length }} selected)</Button>
            </Sheet.Close>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
