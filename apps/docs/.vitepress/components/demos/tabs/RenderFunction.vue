<script setup lang="ts">
import { Tabs } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- Official demo uses Next.js Link via render. This port uses href on Tabs.Tab. -->
  <Tabs class="w-full max-w-md" data-custom="foo">
    <Tabs.ListContainer>
      <Tabs.List aria-label="Options">
        <Tabs.Tab id="getting-started" href="/docs/vue/getting-started/quick-start">Getting Started<Tabs.Indicator /></Tabs.Tab>
        <Tabs.Tab id="components" href="/docs/vue/components/button">Components<Tabs.Indicator /></Tabs.Tab>
        <Tabs.Tab id="releases" href="https://heroui.com/docs/react/components/tabs">Releases<Tabs.Indicator /></Tabs.Tab>
      </Tabs.List>
    </Tabs.ListContainer>
    <Tabs.Panel class="pt-4" id="getting-started"><p>View your project overview and recent activity.</p></Tabs.Panel>
    <Tabs.Panel class="pt-4" id="components"><p>Track your metrics and analyze performance data.</p></Tabs.Panel>
    <Tabs.Panel class="pt-4" id="releases"><p>Generate and download detailed reports.</p></Tabs.Panel>
  </Tabs>
</template>
