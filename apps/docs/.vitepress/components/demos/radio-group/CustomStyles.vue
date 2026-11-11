<script setup lang="ts">
import { Description, Label, Radio, RadioGroup } from "@hero-ui-vue/vue";
</script>
<template>
    <RadioGroup class="w-full max-w-sm gap-3 **:data-[slot=radio]:mt-0" default-value="yearly" name="billing" variant="secondary">
      <Label class="font-medium text-foreground">
        Billing cycle
      </Label>
      <Description>
        Choose how often you are charged.
      </Description>
      <Radio v-for="{ description, label, value } in options" :key="value" :value="value">
        <Radio.Content :class="contentClassName">
          <Radio.Control :class="controlClassName">
            <Radio.Indicator :class="indicatorClassName" />
          </Radio.Control>
          <div class="flex flex-col gap-0.5">
            <span class="font-medium text-foreground group-data-[selected=true]:text-success-soft-foreground">
              {{ label }}
            </span>
            <Description class="group-data-[selected=true]:text-success-soft-foreground/80">
              {{ description }}
            </Description>
          </div>
        </Radio.Content>
      </Radio>
    </RadioGroup>
</template>
