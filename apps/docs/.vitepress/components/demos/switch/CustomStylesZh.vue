<script setup lang="ts">
import { Description, Label, Switch } from "@hero-ui-vue/vue";
</script>
<template>
  <Switch id="autosave">
    <Switch.Content>
      <Switch.Control class="[--switch-control-bg-checked-hover:var(--success)] [--switch-control-bg-checked:var(--success)]">
        <Switch.Thumb />
      </Switch.Control>
      <div class="flex flex-col gap-0.5">
        <Label>自动保存草稿</Label>
        <Description>输入时会自动保存更改。</Description>
      </div>
    </Switch.Content>
  </Switch>
</template>
