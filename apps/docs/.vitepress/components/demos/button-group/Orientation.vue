<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
import { TextAlignCenter, TextAlignJustify, TextAlignLeft, TextAlignRight } from "./icons";
</script>
<template>
  <div class="flex items-start gap-8">
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">Horizontal</span>
      <ButtonGroup orientation="horizontal" variant="tertiary">
        <Button is-icon-only aria-label="Align left">
          <TextAlignLeft />
        </Button>
        <Button is-icon-only aria-label="Align center">
          <ButtonGroup.Separator />
          <TextAlignCenter />
        </Button>
        <Button is-icon-only aria-label="Align right">
          <ButtonGroup.Separator />
          <TextAlignRight />
        </Button>
        <Button is-icon-only aria-label="Justify">
          <ButtonGroup.Separator />
          <TextAlignJustify />
        </Button>
      </ButtonGroup>
    </div>
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">Vertical</span>
      <ButtonGroup orientation="vertical" variant="tertiary">
        <Button is-icon-only aria-label="Align left">
          <TextAlignLeft />
        </Button>
        <Button is-icon-only aria-label="Align center">
          <ButtonGroup.Separator />
          <TextAlignCenter />
        </Button>
        <Button is-icon-only aria-label="Align right">
          <ButtonGroup.Separator />
          <TextAlignRight />
        </Button>
        <Button is-icon-only aria-label="Justify">
          <ButtonGroup.Separator />
          <TextAlignJustify />
        </Button>
      </ButtonGroup>
    </div>
  </div>
</template>
