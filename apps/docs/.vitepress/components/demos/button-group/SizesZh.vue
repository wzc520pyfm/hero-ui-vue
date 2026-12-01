<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-col items-start gap-2">
      <p class="text-sm text-muted">小</p>
      <ButtonGroup size="sm" variant="secondary">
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
      <p class="text-sm text-muted">中（默认）</p>
      <ButtonGroup size="md" variant="secondary">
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
      <p class="text-sm text-muted">大</p>
      <ButtonGroup size="lg" variant="secondary">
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
  </div>
</template>
