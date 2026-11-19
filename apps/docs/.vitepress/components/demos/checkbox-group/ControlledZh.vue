<script setup lang="ts">
import { ref } from "vue";
import { Checkbox, CheckboxGroup, Label } from "@hero-ui-vue/vue";

const selected = ref(["coding", "design"]);
</script>
<template>
    <CheckboxGroup v-model="selected" class="min-w-[320px]" name="skills">
      <Label>
        你的技能
      </Label>
      <Checkbox value="coding">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          编程
        </Checkbox.Content>
      </Checkbox>
      <Checkbox value="design">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          设计
        </Checkbox.Content>
      </Checkbox>
      <Checkbox value="writing">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          写作
        </Checkbox.Content>
      </Checkbox>
      <Label class="my-4 text-sm text-muted">
        已选： 
        {{ selected.join(", ") || "无" }}
      </Label>
    </CheckboxGroup>
</template>
