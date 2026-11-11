<script setup lang="ts">
import { ref } from "vue";
import { Description, Label, Radio, RadioGroup } from "@hero-ui-vue/vue";

const selection = ref("pro");
</script>
<template>
    <div class="flex flex-col gap-4">
      <RadioGroup default-value="pro" name="plan-uncontrolled" @change="(nextValue) => (selection = nextValue)">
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
        Last chosen plan: 
        <span class="font-medium">
          {{ selection }}
        </span>
      </p>
    </div>
</template>
