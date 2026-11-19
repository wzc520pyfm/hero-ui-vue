<script setup lang="ts">
import { Autocomplete, Button, FieldError, Form, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });

const states = [
  { id: "florida", name: "Florida" },
  { id: "delaware", name: "Delaware" },
  { id: "california", name: "California" },
  { id: "texas", name: "Texas" },
  { id: "new-york", name: "New York" },
  { id: "washington", name: "Washington" },
];

const countries = [
  { id: "usa", name: "United States" },
  { id: "canada", name: "Canada" },
  { id: "mexico", name: "Mexico" },
  { id: "uk", name: "United Kingdom" },
  { id: "france", name: "France" },
  { id: "germany", name: "Germany" },
];

function hasMatch(inputValue: string, list: { name: string }[]) {
  return list.some((item) => contains(item.name, inputValue));
}

function onSubmit(event: Event) {
  event.preventDefault();
  alert("表单提交成功！");
}
</script>
<template>
  <Form class="flex w-[256px] flex-col gap-4" @submit="onSubmit">
    <Autocomplete is-required class="w-full" name="state" placeholder="请选择一项" selection-mode="single">
      <Label>州</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value />
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Autocomplete.Popover>
        <Autocomplete.Filter v-slot="{ inputValue }" :filter="contains">
          <SearchField auto-focus aria-label="搜索州名" name="search" variant="secondary">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="搜索州名…" />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <ListBox>
            <ListBox.Item v-for="item in states" :id="item.id" :key="item.id" :text-value="item.name">
              {{ item.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <div v-if="!hasMatch(inputValue, states)" class="empty-state" data-slot="empty-state">
              未找到结果
            </div>
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
      <FieldError />
    </Autocomplete>
    <Autocomplete
      is-required
      class="w-full"
      name="country"
      placeholder="选择一个国家"
      selection-mode="single"
    >
      <Label>国家</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value />
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Autocomplete.Popover>
        <Autocomplete.Filter v-slot="{ inputValue }" :filter="contains">
          <SearchField auto-focus aria-label="搜索国家" name="search" variant="secondary">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="搜索国家…" />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <ListBox>
            <ListBox.Item
              v-for="item in countries"
              :id="item.id"
              :key="item.id"
              :text-value="item.name"
            >
              {{ item.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <div v-if="!hasMatch(inputValue, countries)" class="empty-state" data-slot="empty-state">
              未找到结果
            </div>
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
      <FieldError />
    </Autocomplete>
    <Button type="submit">提交</Button>
  </Form>
</template>
