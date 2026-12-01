<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col items-start gap-2">
      <p class="text-sm text-muted">全部禁用</p>
      <ButtonGroup is-disabled>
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
    </div>
    <div class="flex flex-col items-start gap-2">
      <p class="text-sm text-muted">组已禁用，但单个按钮可覆盖</p>
      <ButtonGroup is-disabled>
        <Button>第一项</Button>
        <Button>
          <ButtonGroup.Separator />
          第二项
        </Button>
        <Button :is-disabled="false">
          <ButtonGroup.Separator />
          第三项（可用）
        </Button>
      </ButtonGroup>
    </div>
  </div>
</template>
