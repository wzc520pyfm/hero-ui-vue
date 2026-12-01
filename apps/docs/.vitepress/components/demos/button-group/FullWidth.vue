<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
import { TextAlignCenter, TextAlignLeft, TextAlignRight } from "./icons";
</script>
<template>
  <div class="w-[400px] space-y-3">
    <ButtonGroup full-width>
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
    <ButtonGroup full-width>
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
    </ButtonGroup>
  </div>
</template>
