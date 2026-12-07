<script setup lang="ts">
import { ref } from "vue";
import { Accordion } from "@hero-ui-vue/vue";
import { Minus, Plus } from "../../icons";
import { ChevronsDownIcon, CircleChevronDownIcon } from "../gravity-icons";

const expandedKeys = ref(new Set<string | number>([""]));
</script>
<template>
  <Accordion
    class="w-full max-w-md"
    :expanded-keys="expandedKeys"
    variant="surface"
    @update:expanded-keys="expandedKeys = $event"
  >
    <Accordion.Item id="1">
      <Accordion.Heading>
        <Accordion.Trigger>使用加号/减号图标<Accordion.Indicator><Minus v-if="expandedKeys.has('1')" /><Plus v-else /></Accordion.Indicator></Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body>折叠时显示加号图标，展开时切换为减号图标。</Accordion.Body>
      </Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item id="2">
      <Accordion.Heading>
        <Accordion.Trigger>使用圆形箭头图标<Accordion.Indicator><CircleChevronDownIcon /></Accordion.Indicator></Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body>此项使用圆形内的箭头作为指示器，旋转动画会自动应用。</Accordion.Body>
      </Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item id="3">
      <Accordion.Heading>
        <Accordion.Trigger>使用双箭头图标<Accordion.Indicator><ChevronsDownIcon /></Accordion.Indicator></Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body>此项使用双箭头图标。传入任意图标后，在条目展开时都会获得旋转动画。</Accordion.Body>
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion>
</template>
