<script setup lang="ts">
import { Card } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <Card v-for="item in [
      { variant: 'transparent' as const, title: '透明', desc: '背景透明，视觉层级较低（transparent）', body: '适合次要内容或嵌套在其它容器中的卡片' },
      { variant: 'default' as const, title: '默认', desc: '标准外观（bg-surface）', body: '大多数场景的默认卡片变体' },
      { variant: 'secondary' as const, title: '次要', desc: '中等强调（bg-surface-secondary）', body: '用于需要适度吸引注意力的内容' },
      { variant: 'tertiary' as const, title: '第三', desc: '更高强调（bg-surface-tertiary）', body: '适合主要内容或需要突出的展示位' },
    ]" :key="item.variant" class="w-[320px]" :variant="item.variant">
      <Card.Header>
        <Card.Title>{{ item.title }}</Card.Title>
        <Card.Description>{{ item.desc }}</Card.Description>
      </Card.Header>
      <Card.Content>
        <p>{{ item.body }}</p>
      </Card.Content>
    </Card>
  </div>
</template>
