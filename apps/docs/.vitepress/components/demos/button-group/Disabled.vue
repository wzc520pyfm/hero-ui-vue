<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col items-start gap-2">
      <p class="text-sm text-muted">All buttons disabled</p>
      <ButtonGroup is-disabled>
        <Button>First</Button>
        <Button>
          <ButtonGroup.Separator />
          Second
        </Button>
        <Button>
          <ButtonGroup.Separator />
          Third
        </Button>
      </ButtonGroup>
    </div>
    <div class="flex flex-col items-start gap-2">
      <p class="text-sm text-muted">Group disabled, but one button overrides</p>
      <ButtonGroup is-disabled>
        <Button>First</Button>
        <Button>
          <ButtonGroup.Separator />
          Second
        </Button>
        <Button :is-disabled="false">
          <ButtonGroup.Separator />
          Third (enabled)
        </Button>
      </ButtonGroup>
    </div>
  </div>
</template>
