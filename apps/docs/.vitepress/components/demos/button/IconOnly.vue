<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
import { Plus, TrashBin } from "../../icons";
</script>
<template>
  <div class="flex flex-wrap items-center gap-3">
    <Button is-icon-only aria-label="Add"><Plus /></Button>
    <Button is-icon-only variant="secondary" aria-label="Add"><Plus /></Button>
    <Button is-icon-only variant="danger" aria-label="Delete"><TrashBin /></Button>
  </div>
</template>
