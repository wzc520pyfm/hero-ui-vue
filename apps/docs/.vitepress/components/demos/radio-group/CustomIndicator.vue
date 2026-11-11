<script setup lang="ts">
import { Description, Label, Radio, RadioGroup } from "@hero-ui-vue/vue";
</script>
<template>
    <RadioGroup default-value="premium" name="plan-custom-indicator">
      <Label>
        Plan selection
      </Label>
      <Description>
        Choose the plan that suits you best
      </Description>
      <Radio value="basic">
        <Radio.Content>
          <Radio.Control>
            <Radio.Indicator #default="{ isSelected }">
              <span v-if="isSelected" class="text-xs leading-none text-background">
                ✓
              </span>
              <template v-else>
              {{ null }}

              </template>
            </Radio.Indicator>
          </Radio.Control>
          Basic Plan
        </Radio.Content>
        <Description>
          Includes 100 messages per month
        </Description>
      </Radio>
      <Radio value="premium">
        <Radio.Content>
          <Radio.Control>
            <Radio.Indicator #default="{ isSelected }">
              <span v-if="isSelected" class="text-xs leading-none text-background">
                ✓
              </span>
              <template v-else>
              {{ null }}

              </template>
            </Radio.Indicator>
          </Radio.Control>
          Premium Plan
        </Radio.Content>
        <Description>
          Includes 200 messages per month
        </Description>
      </Radio>
      <Radio value="business">
        <Radio.Content>
          <Radio.Control>
            <Radio.Indicator #default="{ isSelected }">
              <span v-if="isSelected" class="text-xs leading-none text-background">
                ✓
              </span>
              <template v-else>
              {{ null }}

              </template>
            </Radio.Indicator>
          </Radio.Control>
          Business Plan
        </Radio.Content>
        <Description>
          Unlimited messages
        </Description>
      </Radio>
    </RadioGroup>
</template>
