<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
import { Globe, Plus, TrashBin } from "./icons";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col items-start gap-2">
      <p class="text-sm text-muted">带图标</p>
      <ButtonGroup variant="secondary">
        <Button>
          <Globe />
          搜索
        </Button>
        <Button>
          <ButtonGroup.Separator />
          <Plus />
          添加
        </Button>
        <Button>
          <ButtonGroup.Separator />
          <TrashBin />
          删除
        </Button>
      </ButtonGroup>
    </div>
    <div class="flex flex-col items-start gap-2">
      <p class="text-sm text-muted">仅图标按钮</p>
      <ButtonGroup variant="tertiary">
        <Button is-icon-only aria-label="搜索">
          <Globe />
        </Button>
        <Button is-icon-only aria-label="添加">
          <ButtonGroup.Separator />
          <Plus />
        </Button>
        <Button is-icon-only aria-label="删除">
          <ButtonGroup.Separator />
          <TrashBin />
        </Button>
      </ButtonGroup>
    </div>
  </div>
</template>
