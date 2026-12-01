<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
import { Globe, Plus, TrashBin } from "./icons";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col items-start gap-2">
      <p class="text-sm text-muted">With icons</p>
      <ButtonGroup variant="secondary">
        <Button>
          <Globe />
          Search
        </Button>
        <Button>
          <ButtonGroup.Separator />
          <Plus />
          Add
        </Button>
        <Button>
          <ButtonGroup.Separator />
          <TrashBin />
          Delete
        </Button>
      </ButtonGroup>
    </div>
    <div class="flex flex-col items-start gap-2">
      <p class="text-sm text-muted">Icon only buttons</p>
      <ButtonGroup variant="tertiary">
        <Button is-icon-only aria-label="Search">
          <Globe />
        </Button>
        <Button is-icon-only aria-label="Add">
          <ButtonGroup.Separator />
          <Plus />
        </Button>
        <Button is-icon-only aria-label="Delete">
          <ButtonGroup.Separator />
          <TrashBin />
        </Button>
      </ButtonGroup>
    </div>
  </div>
</template>
