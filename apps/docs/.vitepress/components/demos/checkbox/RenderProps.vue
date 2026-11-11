<script setup lang="ts">
import { Checkbox, Description } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox id="render-props-terms" #default="{ isSelected }">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        <template v-if="isSelected">Terms accepted</template>
        <template v-else>Accept terms</template>
      </Checkbox.Content>
      <Description>
        <template v-if="isSelected">Thank you for accepting</template>
        <template v-else>Please read and accept the terms</template>
      </Description>
    </Checkbox>
</template>
