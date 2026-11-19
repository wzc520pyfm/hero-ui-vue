<script setup lang="ts">
import { Checkbox, CheckboxGroup, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <CheckboxGroup name="features">
      <Label>
        功能
      </Label>
      <Description>
        选择你需要的功能
      </Description>
      <Checkbox value="notifications">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator #default="{ isSelected }">
              <svg v-if="isSelected" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" :stroke-width="2" view-box="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
              <template v-else>
              {{ null }}

              </template>
            </Checkbox.Indicator>
          </Checkbox.Control>
          邮件通知
        </Checkbox.Content>
        <Description>
          通过邮件接收更新
        </Description>
      </Checkbox>
      <Checkbox value="newsletter">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator #default="{ isSelected }">
              <svg v-if="isSelected" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" :stroke-width="2" view-box="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
              <template v-else>
              {{ null }}

              </template>
            </Checkbox.Indicator>
          </Checkbox.Control>
          邮件通讯
        </Checkbox.Content>
        <Description>
          每周接收邮件简报
        </Description>
      </Checkbox>
    </CheckboxGroup>
</template>
