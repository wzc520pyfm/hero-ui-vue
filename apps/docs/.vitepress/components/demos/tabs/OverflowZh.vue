<script setup lang="ts">
import { Tabs } from "@hero-ui-vue/vue";

const items = [
  { id: "overview", label: "概览" },
  { id: "analytics", label: "分析" },
  { id: "reports", label: "报告" },
  { id: "performance", label: "性能" },
  { id: "engagement", label: "互动" },
  { id: "audience", label: "受众" },
  { id: "acquisition", label: "获取" },
  { id: "retention", label: "留存" },
  { id: "settings", label: "设置" },
];
</script>
<template>
  <div class="w-[400px]">
    <Tabs>
      <Tabs.ListContainer>
        <Tabs.List aria-label="溢出选项">
          <Tabs.Tab v-for="item in items" :key="item.id" :id="item.id">
            {{ item.label }}
            <Tabs.Indicator />
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.ListContainer>
      <Tabs.Panel v-for="item in items" :key="item.id" class="pt-4" :id="item.id">
        <p>{{ item.label }} panel content.</p>
      </Tabs.Panel>
    </Tabs>
  </div>
</template>
