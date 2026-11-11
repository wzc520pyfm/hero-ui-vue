<script setup lang="ts">
import { Description, Radio, RadioGroup } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-8">
      <div class="flex flex-col gap-2">
        <p class="text-sm font-medium text-muted">
          Primary variant
        </p>
        <RadioGroup default-value="option1" name="primary-plan" variant="primary">
          <Radio value="option1">
            <Radio.Content>
              <Radio.Control>
                <Radio.Indicator />
              </Radio.Control>
              Option 1
            </Radio.Content>
            <Description>
              Standard styling with default background
            </Description>
          </Radio>
          <Radio value="option2">
            <Radio.Content>
              <Radio.Control>
                <Radio.Indicator />
              </Radio.Control>
              Option 2
            </Radio.Content>
            <Description>
              Another option with primary styling
            </Description>
          </Radio>
        </RadioGroup>
      </div>
      <div class="flex flex-col gap-2">
        <p class="text-sm font-medium text-muted">
          Secondary variant
        </p>
        <RadioGroup default-value="option1" name="secondary-plan" variant="secondary">
          <Radio value="option1">
            <Radio.Content>
              <Radio.Control>
                <Radio.Indicator />
              </Radio.Control>
              Option 1
            </Radio.Content>
            <Description>
              Lower emphasis variant for use in surfaces
            </Description>
          </Radio>
          <Radio value="option2">
            <Radio.Content>
              <Radio.Control>
                <Radio.Indicator />
              </Radio.Control>
              Option 2
            </Radio.Content>
            <Description>
              Another option with secondary styling
            </Description>
          </Radio>
        </RadioGroup>
      </div>
    </div>
</template>
