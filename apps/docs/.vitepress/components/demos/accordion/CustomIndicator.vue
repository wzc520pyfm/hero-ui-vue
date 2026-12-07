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
        <Accordion.Trigger>Using Plus/Minus Icon<Accordion.Indicator><Minus v-if="expandedKeys.has('1')" /><Plus v-else /></Accordion.Indicator></Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body>This accordion uses a plus icon that transforms when expanded. The icon automatically rotates 45 degrees to form an X.</Accordion.Body>
      </Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item id="2">
      <Accordion.Heading>
        <Accordion.Trigger>Using Caret Icon<Accordion.Indicator><CircleChevronDownIcon /></Accordion.Indicator></Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body>This item uses a caret icon for the indicator. The rotation animation is applied automatically.</Accordion.Body>
      </Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item id="3">
      <Accordion.Heading>
        <Accordion.Trigger>Using Arrow Icon<Accordion.Indicator><ChevronsDownIcon /></Accordion.Indicator></Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body>This item uses an arrow icon. Any icon you pass will receive the rotation animation when the item expands.</Accordion.Body>
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion>
</template>
