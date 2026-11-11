<script setup lang="ts">
import { Tabs } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- Official demo uses Next.js Link via render. This port uses href on Tabs.Tab. -->
  <Tabs class="w-full max-w-md" data-custom="foo">
    <Tabs.ListContainer>
      <Tabs.List aria-label="Options">
        <Tabs.Tab id="getting-started" href="/docs/vue/getting-started/quick-start">
          Getting Started
          <Tabs.Indicator />
        </Tabs.Tab>
        <Tabs.Tab id="components" href="/docs/vue/components/button">
          Components
          <Tabs.Indicator />
        </Tabs.Tab>
        <Tabs.Tab id="releases" href="https://heroui.com/docs/react/components/tabs">
          Releases
          <Tabs.Indicator />
        </Tabs.Tab>
      </Tabs.List>
    </Tabs.ListContainer>
    <Tabs.Panel class="pt-4" id="getting-started">
      <p>Start here if you are new to Hero UI Vue.</p>
    </Tabs.Panel>
    <Tabs.Panel class="pt-4" id="components">
      <p>Browse the Vue component docs.</p>
    </Tabs.Panel>
    <Tabs.Panel class="pt-4" id="releases">
      <p>See the official Hero UI React changelog on heroui.com.</p>
    </Tabs.Panel>
  </Tabs>
</template>
