<script setup lang="ts">
import { Checkbox, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex items-center gap-3">
      <Checkbox id="label-marketing">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
        </Checkbox.Content>
      </Checkbox>
      <Label for="label-marketing">
        Send me marketing emails
      </Label>
    </div>
</template>
