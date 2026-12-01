<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
import { TextAlignCenter, TextAlignLeft, TextAlignRight } from "./icons";
</script>
<template>
  <div class="w-[400px] space-y-3">
    <ButtonGroup full-width>
      <Button>第一项</Button>
      <Button>
        <ButtonGroup.Separator />
        第二项
      </Button>
      <Button>
        <ButtonGroup.Separator />
        第三项
      </Button>
    </ButtonGroup>
    <ButtonGroup full-width>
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
    </ButtonGroup>
  </div>
</template>
