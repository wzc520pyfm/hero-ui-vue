<script setup lang="ts">
import { Tabs } from "@hero-ui-vue/vue";

const items = [
  { id: "overview", label: "Overview" },
  { id: "analytics", label: "Analytics" },
  { id: "reports", label: "Reports" },
  { id: "performance", label: "Performance" },
  { id: "engagement", label: "Engagement" },
  { id: "audience", label: "Audience" },
  { id: "acquisition", label: "Acquisition" },
  { id: "retention", label: "Retention" },
  { id: "settings", label: "Settings" },
];
</script>
<template>
  <div class="w-[400px]">
    <Tabs>
      <Tabs.ListContainer>
        <Tabs.List aria-label="Overflow options">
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
