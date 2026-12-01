<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
import { Envelope, Globe, Plus, TrashBin } from "./icons";
</script>
<template>
  <div class="flex flex-wrap gap-3">
    <Button>
      <Globe />
      搜索
    </Button>
    <Button variant="secondary">
      <Plus />
      添加成员
    </Button>
    <Button variant="tertiary">
      <Envelope />
      邮件
    </Button>
    <Button variant="danger">
      <TrashBin />
      删除
    </Button>
  </div>
</template>
