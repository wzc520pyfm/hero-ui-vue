<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
import { TextAlignCenter, TextAlignJustify, TextAlignLeft, TextAlignRight } from "./icons";
</script>
<template>
  <div class="flex items-start gap-8">
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">横向</span>
      <ButtonGroup orientation="horizontal" variant="tertiary">
        <Button is-icon-only aria-label="左对齐">
          <TextAlignLeft />
        </Button>
        <Button is-icon-only aria-label="居中对齐">
          <ButtonGroup.Separator />
          <TextAlignCenter />
        </Button>
        <Button is-icon-only aria-label="右对齐">
          <ButtonGroup.Separator />
          <TextAlignRight />
        </Button>
        <Button is-icon-only aria-label="两端对齐">
          <ButtonGroup.Separator />
          <TextAlignJustify />
        </Button>
      </ButtonGroup>
    </div>
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">纵向</span>
      <ButtonGroup orientation="vertical" variant="tertiary">
        <Button is-icon-only aria-label="左对齐">
          <TextAlignLeft />
        </Button>
        <Button is-icon-only aria-label="居中对齐">
          <ButtonGroup.Separator />
          <TextAlignCenter />
        </Button>
        <Button is-icon-only aria-label="右对齐">
          <ButtonGroup.Separator />
          <TextAlignRight />
        </Button>
        <Button is-icon-only aria-label="两端对齐">
          <ButtonGroup.Separator />
          <TextAlignJustify />
        </Button>
      </ButtonGroup>
    </div>
  </div>
</template>
