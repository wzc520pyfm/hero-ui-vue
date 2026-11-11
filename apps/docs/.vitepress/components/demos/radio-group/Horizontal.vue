<script setup lang="ts">
import { Description, Label, Radio, RadioGroup } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-4">
      <Label>
        Subscription plan
      </Label>
      <RadioGroup default-value="pro" name="plan-orientation" orientation="horizontal">
        <Radio value="starter">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            Starter
          </Radio.Content>
          <Description>
            For side projects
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
            Advanced reporting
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
            Up to 10 teammates
          </Description>
        </Radio>
      </RadioGroup>
    </div>
</template>
