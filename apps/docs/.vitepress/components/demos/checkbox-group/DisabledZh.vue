<script setup lang="ts">
import { Checkbox, CheckboxGroup, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <CheckboxGroup is-disabled name="disabled-features">
      <Label>
        功能
      </Label>
      <Description>
        功能选择暂时不可用
      </Description>
      <Checkbox value="feature1">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          功能一
        </Checkbox.Content>
        <Description>
          该功能即将推出
        </Description>
      </Checkbox>
      <Checkbox value="feature2">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          功能二
        </Checkbox.Content>
        <Description>
          该功能即将推出
        </Description>
      </Checkbox>
    </CheckboxGroup>
</template>
