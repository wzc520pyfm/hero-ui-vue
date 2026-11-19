<script setup lang="ts">
import { Checkbox, Description } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox id="render-props-terms" #default="{ isSelected }">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        <template v-if="isSelected">已同意条款</template>
        <template v-else>接受条款</template>
      </Checkbox.Content>
      <Description>
        <template v-if="isSelected">感谢您的确认</template>
        <template v-else>请先阅读并接受条款</template>
      </Description>
    </Checkbox>
</template>
