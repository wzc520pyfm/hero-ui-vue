<script setup lang="ts">
import { Button, Popover } from "@hero-ui-vue/vue";
import { EllipsisIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex items-center gap-4">
    <Popover>
      <Button variant="secondary">With Arrow</Button>
      <Popover.Content class="max-w-64">
        <Popover.Dialog>
          <Popover.Arrow />
          <Popover.Heading>Popover with Arrow</Popover.Heading>
          <p class="mt-2 text-sm text-muted">The arrow shows which element triggered the popover.</p>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>

    <Popover>
      <Button is-icon-only aria-label="More options" variant="tertiary">
        <EllipsisIcon />
      </Button>
      <Popover.Content class="max-w-64" :offset="10">
        <Popover.Dialog>
          <Popover.Arrow />
          <Popover.Heading>Popover with Arrow</Popover.Heading>
          <p class="mt-2 text-sm text-muted">The arrow shows which element triggered the popover.</p>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  </div>
</template>
