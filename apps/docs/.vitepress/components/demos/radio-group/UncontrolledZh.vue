<script setup lang="ts">
import { ref } from "vue";
import { Description, Label, Radio, RadioGroup } from "@hero-ui-vue/vue";

const selection = ref("pro");
</script>
<template>
    <div class="flex flex-col gap-4">
      <RadioGroup default-value="pro" name="plan-uncontrolled" @change="(nextValue) => (selection = nextValue)">
        <Label>
          订阅套餐
        </Label>
        <Radio value="starter">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            入门版
          </Radio.Content>
          <Description>
            适合副项目和小型团队
          </Description>
        </Radio>
        <Radio value="pro">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            专业版
          </Radio.Content>
          <Description>
            高级报表与分析
          </Description>
        </Radio>
        <Radio value="teams">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            团队版
          </Radio.Content>
          <Description>
            最多可与 10 名队友共享访问权限
          </Description>
        </Radio>
      </RadioGroup>
      <p class="text-sm text-muted">
        上次选择的套餐： 
        <span class="font-medium">
          {{ selection }}
        </span>
      </p>
    </div>
</template>
