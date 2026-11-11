<script setup lang="ts">
import { Checkbox, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-6">
      <div class="flex flex-col gap-3">
        <Label class="text-muted">
          Rounded checkboxes
        </Label>
        <Checkbox class="[&amp;_[data-slot='checkbox-default-indicator--checkmark']]:size-2" name="small-rounded">
          <Checkbox.Content>
            <Checkbox.Control class="size-3 rounded-full before:rounded-full">
              <Checkbox.Indicator />
            </Checkbox.Control>
            Small size
          </Checkbox.Content>
        </Checkbox>
      </div>
      <div class="flex flex-col gap-3">
        <Checkbox name="default-rounded">
          <Checkbox.Content>
            <Checkbox.Control class="size-4 rounded-full before:rounded-full">
              <Checkbox.Indicator />
            </Checkbox.Control>
            Default size
          </Checkbox.Content>
        </Checkbox>
      </div>
      <div class="flex flex-col gap-3">
        <Checkbox name="large-rounded">
          <Checkbox.Content>
            <Checkbox.Control class="size-5 rounded-full before:rounded-full">
              <Checkbox.Indicator />
            </Checkbox.Control>
            Large size
          </Checkbox.Content>
        </Checkbox>
      </div>
      <div class="flex flex-col gap-3">
        <Checkbox class="[&amp;_[data-slot='checkbox-default-indicator--checkmark']]:size-4" name="xl-rounded">
          <Checkbox.Content>
            <Checkbox.Control class="size-6 rounded-full before:rounded-full">
              <Checkbox.Indicator />
            </Checkbox.Control>
            Extra large size
          </Checkbox.Content>
        </Checkbox>
      </div>
    </div>
</template>
