<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import {
  Autocomplete,
  Description,
  EmptyState,
  Label,
  ListBox,
  SearchField,
  useFilter,
} from "@hero-ui-vue/vue";

interface City {
  name: string;
  country: string;
}

const allCities: City[] = [
  { country: "美国", name: "纽约" },
  { country: "美国", name: "洛杉矶" },
  { country: "美国", name: "芝加哥" },
  { country: "英国", name: "伦敦" },
  { country: "法国", name: "巴黎" },
  { country: "日本", name: "东京" },
  { country: "澳大利亚", name: "悉尼" },
  { country: "加拿大", name: "多伦多" },
  { country: "德国", name: "柏林" },
  { country: "西班牙", name: "马德里" },
];

const selectedKey = ref<string | null>(null);
const isLoading = ref(false);
const { contains } = useFilter({ sensitivity: "base" });
let pending = "";
let timer: ReturnType<typeof setTimeout> | undefined;

function customFilter(text: string, inputValue: string) {
  if (!inputValue) {
    pending = "";
    isLoading.value = false;
    return true;
  }
  if (pending !== inputValue) {
    pending = inputValue;
    isLoading.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (pending === inputValue) isLoading.value = false;
    }, 300);
  }
  return contains(text, inputValue);
}

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <Autocomplete
    v-model="selectedKey"
    class="w-[256px]"
    placeholder="搜索城市"
    selection-mode="single"
  >
    <Label>城市</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter :filter="customFilter">
        <SearchField auto-focus aria-label="搜索城市" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="搜索城市…" />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <template #empty>
            <EmptyState>{{ isLoading ? "搜索中…" : "未找到城市" }}</EmptyState>
          </template>
          <ListBox.Item
            v-for="city in allCities"
            :id="city.name"
            :key="city.name"
            :text-value="city.name"
          >
            <div class="flex flex-col">
              <Label>{{ city.name }}</Label>
              <Description>{{ city.country }}</Description>
            </div>
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
