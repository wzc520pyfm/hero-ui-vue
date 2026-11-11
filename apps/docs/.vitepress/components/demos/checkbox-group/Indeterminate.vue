<script setup lang="ts">
import { ref } from "vue";
import { Checkbox, CheckboxGroup } from "@hero-ui-vue/vue";

const selected = ref(["coding"]);
const allOptions = ["coding", "design", "writing"];
</script>
<template>
    <div>
      <Checkbox
        :is-selected="selected.length === allOptions.length"
        :is-indeterminate="selected.length > 0 && selected.length < allOptions.length"
        name="select-all"
        @change="(isSelected: boolean) => (selected = isSelected ? allOptions : [])"
      >
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          Select all
        </Checkbox.Content>
      </Checkbox>
      <div class="ms-6 flex flex-col gap-2">
        <CheckboxGroup v-model="selected">
          <Checkbox value="coding">
            <Checkbox.Content>
              <Checkbox.Control>
                <Checkbox.Indicator />
              </Checkbox.Control>
              Coding
            </Checkbox.Content>
          </Checkbox>
          <Checkbox value="design">
            <Checkbox.Content>
              <Checkbox.Control>
                <Checkbox.Indicator />
              </Checkbox.Control>
              Design
            </Checkbox.Content>
          </Checkbox>
          <Checkbox value="writing">
            <Checkbox.Content>
              <Checkbox.Control>
                <Checkbox.Indicator />
              </Checkbox.Control>
              Writing
            </Checkbox.Content>
          </Checkbox>
        </CheckboxGroup>
      </div>
    </div>
</template>
