<script setup lang="ts">
import { computed, ref } from "vue";
import {
  Button,
  EmptyState,
  Label,
  ListBox,
  ListLayout,
  SearchField,
  Sheet,
  Virtualizer,
} from "@hero-ui-vue/vue";
import { Magnifier } from "../../icons";
import type { Profession } from "./professions";

const props = defineProps<{
  professions: Profession[];
  trigger: string;
  dialogLabel: string;
  searchLabel: string;
  searchPlaceholder: string;
  empty: string;
  listLabel: string;
  selectedLabel: string;
}>();

const snaps = ["355px"];
const isOpen = ref(false);
const search = ref("");
const selected = ref<string | null>(null);

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase();
  if (!query) return props.professions;
  return props.professions.filter((item) => item.name.toLowerCase().includes(query));
});

function onOpenChange(open: boolean) {
  if (!open) search.value = "";
}

function onAction(key: string | number) {
  const profession = props.professions.find((item) => item.id === Number(key));
  if (!profession) return;
  selected.value = profession.name;
  isOpen.value = false;
}
</script>
<template>
  <div class="flex flex-col items-center gap-3">
    <Sheet v-model:is-open="isOpen" :snap-points="snaps" @open-change="onOpenChange">
      <Sheet.Trigger>
        <Button variant="secondary">{{ trigger }}</Button>
      </Sheet.Trigger>
      <Sheet.Backdrop>
        <Sheet.Content class="mx-auto max-h-[95vh] max-w-[420px]">
          <Sheet.Dialog :aria-label="dialogLabel">
            <Sheet.Handle />
            <Sheet.Body class="flex min-h-0 flex-col gap-0 overflow-hidden p-0">
              <div class="px-4 pt-1 pb-2">
                <SearchField v-model="search" :aria-label="searchLabel" variant="secondary">
                  <SearchField.Group>
                    <SearchField.SearchIcon />
                    <SearchField.Input :placeholder="searchPlaceholder" />
                    <SearchField.ClearButton />
                  </SearchField.Group>
                </SearchField>
              </div>
              <EmptyState
                v-if="filtered.length === 0"
                class="flex min-h-32 flex-1 flex-col items-center justify-center gap-2"
              >
                <Magnifier class="size-5 text-muted" />
                <p class="text-sm text-muted">{{ empty }}</p>
              </EmptyState>
              <Virtualizer v-else :layout="ListLayout" :layout-options="{ padding: 12, rowHeight: 36 }">
                <ListBox
                  :aria-label="listLabel"
                  class="min-h-0 flex-1 overflow-y-auto p-0"
                  :items="filtered"
                  selection-mode="single"
                  @action="onAction"
                >
                  <template #default="{ item }">
                    <ListBox.Item :id="item.id" :text-value="item.name">
                      <Label>{{ item.name }}</Label>
                    </ListBox.Item>
                  </template>
                </ListBox>
              </Virtualizer>
            </Sheet.Body>
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
    <p class="text-sm text-muted">
      {{ selectedLabel }} <span class="font-medium text-foreground">{{ selected }}</span>
    </p>
  </div>
</template>
