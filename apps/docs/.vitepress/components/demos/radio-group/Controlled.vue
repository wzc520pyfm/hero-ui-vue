<script setup lang="ts">
import { ref } from "vue";
import { Description, Label, Radio, RadioGroup } from "@hero-ui-vue/vue";

const value = ref("pro");
</script>
<template>
    <div class="flex flex-col gap-4">
      <RadioGroup v-model="value" name="plan-controlled">
        <Label>
          Subscription plan
        </Label>
        <Radio value="starter">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            Starter
          </Radio.Content>
          <Description>
            For side projects and small teams
          </Description>
        </Radio>
        <Radio value="pro">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            Pro
          </Radio.Content>
          <Description>
            Advanced reporting and analytics
          </Description>
        </Radio>
        <Radio value="teams">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            Teams
          </Radio.Content>
          <Description>
            Share access with up to 10 teammates
          </Description>
        </Radio>
      </RadioGroup>
      <p class="text-sm text-muted">
        Selected plan: 
        <span class="font-medium">
          {{ value }}
        </span>
      </p>
    </div>
</template>
