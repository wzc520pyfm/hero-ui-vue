<script setup lang="ts">
import { Tabs } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- Official demo uses Next.js Link via render. This port uses href on Tabs.Tab. -->
  <Tabs class="w-full max-w-md" data-custom="foo">
    <Tabs.ListContainer>
      <Tabs.List aria-label="选项">
        <Tabs.Tab id="getting-started" href="/docs/vue/getting-started/quick-start">快速入门<Tabs.Indicator /></Tabs.Tab>
        <Tabs.Tab id="components" href="/docs/vue/components/button">组件<Tabs.Indicator /></Tabs.Tab>
        <Tabs.Tab id="releases" href="https://heroui.com/docs/react/components/tabs">发布说明<Tabs.Indicator /></Tabs.Tab>
      </Tabs.List>
    </Tabs.ListContainer>
    <Tabs.Panel class="pt-4" id="getting-started"><p>查看项目概览与近期活动。</p></Tabs.Panel>
    <Tabs.Panel class="pt-4" id="components"><p>跟踪指标并分析性能数据。</p></Tabs.Panel>
    <Tabs.Panel class="pt-4" id="releases"><p>生成并下载详细报告。</p></Tabs.Panel>
  </Tabs>
</template>
