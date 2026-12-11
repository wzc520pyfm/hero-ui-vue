<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, EmptyState, Label, ListBox, SearchField, Tag, TagGroup, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const selectedKey1 = ref<string | null>(null);
const selectedKey2 = ref<string | null>(null);
const selectedKeys1 = ref<string[]>([]);
const selectedKeys2 = ref<string[]>([]);

const items = [
  { id: "option1", name: "Option 1" },
  { id: "option2", name: "Option 2" },
  { id: "option3", name: "Option 3" },
  { id: "option4", name: "Option 4" },
];


function onRemove(which: 1 | 2, keys: Set<string | number>) {
  const target = which === 1 ? selectedKeys1 : selectedKeys2;
  target.value = target.value.filter((key) => !keys.has(key));
}
</script>
<template>
  <div class="flex flex-col gap-8">
    <div class="flex flex-col gap-4">
      <h3 class="text-lg font-semibold">Single Select Variants</h3>
      <Autocomplete
        v-model="selectedKey1"
        class="w-[256px]"
        placeholder="Select one"
        selection-mode="single"
        variant="primary"
      >
        <Label>Primary variant</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value />
          <Autocomplete.ClearButton />
          <Autocomplete.Indicator />
        </Autocomplete.Trigger>
        <Autocomplete.Popover>
          <Autocomplete.Filter :filter="contains">
            <SearchField auto-focus aria-label="Search options" name="search" variant="secondary">
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="Search..." />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>
            <ListBox>
            <template #empty>
              <EmptyState>No results found</EmptyState>
            </template>
              <ListBox.Item v-for="item in items" :id="item.id" :key="item.id" :text-value="item.name">
                {{ item.name }}
                <ListBox.ItemIndicator />
              </ListBox.Item>
        </ListBox>
          </Autocomplete.Filter>
        </Autocomplete.Popover>
      </Autocomplete>
      <Autocomplete
        v-model="selectedKey2"
        class="w-[256px]"
        placeholder="Select one"
        selection-mode="single"
        variant="secondary"
      >
        <Label>Secondary variant</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value />
          <Autocomplete.ClearButton />
          <Autocomplete.Indicator />
        </Autocomplete.Trigger>
        <Autocomplete.Popover>
          <Autocomplete.Filter :filter="contains">
            <SearchField auto-focus aria-label="Search options" name="search" variant="secondary">
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="Search..." />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>
            <ListBox>
            <template #empty>
              <EmptyState>No results found</EmptyState>
            </template>
              <ListBox.Item v-for="item in items" :id="item.id" :key="'s-' + item.id" :text-value="item.name">
                {{ item.name }}
                <ListBox.ItemIndicator />
              </ListBox.Item>
        </ListBox>
          </Autocomplete.Filter>
        </Autocomplete.Popover>
      </Autocomplete>
    </div>
    <div class="flex flex-col gap-4">
      <h3 class="text-lg font-semibold">Multiple Select Variants</h3>
      <Autocomplete
        v-model="selectedKeys1"
        class="w-[256px]"
        placeholder="Select multiple"
        selection-mode="multiple"
        variant="primary"
      >
        <Label>Primary variant</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value>
            <template #default="{ defaultChildren, isPlaceholder, state }">
              <template v-if="isPlaceholder || state.selectedItems.length === 0">{{ defaultChildren }}</template>
              <TagGroup v-else size="sm" @remove="onRemove(1, $event)">
                <TagGroup.List>
                  <Tag v-for="item in state.selectedItems" :id="item.key" :key="String(item.key)">
                    {{ item.textValue }}
                  </Tag>
                </TagGroup.List>
              </TagGroup>
            </template>
          </Autocomplete.Value>
          <Autocomplete.ClearButton />
          <Autocomplete.Indicator />
        </Autocomplete.Trigger>
        <Autocomplete.Popover>
          <Autocomplete.Filter :filter="contains">
            <SearchField auto-focus aria-label="Search options" name="search" variant="secondary">
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="Search..." />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>
            <ListBox>
            <template #empty>
              <EmptyState>No results found</EmptyState>
            </template>
              <ListBox.Item v-for="item in items" :id="item.id" :key="'m1-' + item.id" :text-value="item.name">
                {{ item.name }}
                <ListBox.ItemIndicator />
              </ListBox.Item>
        </ListBox>
          </Autocomplete.Filter>
        </Autocomplete.Popover>
      </Autocomplete>
      <Autocomplete
        v-model="selectedKeys2"
        class="w-[256px]"
        placeholder="Select multiple"
        selection-mode="multiple"
        variant="secondary"
      >
        <Label>Secondary variant</Label>
        <Autocomplete.Trigger>
          <Autocomplete.Value>
            <template #default="{ defaultChildren, isPlaceholder, state }">
              <template v-if="isPlaceholder || state.selectedItems.length === 0">{{ defaultChildren }}</template>
              <TagGroup v-else size="sm" variant="surface" @remove="onRemove(2, $event)">
                <TagGroup.List>
                  <Tag v-for="item in state.selectedItems" :id="item.key" :key="String(item.key)">
                    {{ item.textValue }}
                  </Tag>
                </TagGroup.List>
              </TagGroup>
            </template>
          </Autocomplete.Value>
          <Autocomplete.ClearButton />
          <Autocomplete.Indicator />
        </Autocomplete.Trigger>
        <Autocomplete.Popover>
          <Autocomplete.Filter :filter="contains">
            <SearchField auto-focus aria-label="Search options" name="search" variant="secondary">
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="Search..." />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>
            <ListBox>
            <template #empty>
              <EmptyState>No results found</EmptyState>
            </template>
              <ListBox.Item v-for="item in items" :id="item.id" :key="'m2-' + item.id" :text-value="item.name">
                {{ item.name }}
                <ListBox.ItemIndicator />
              </ListBox.Item>
        </ListBox>
          </Autocomplete.Filter>
        </Autocomplete.Popover>
      </Autocomplete>
    </div>
  </div>
</template>
