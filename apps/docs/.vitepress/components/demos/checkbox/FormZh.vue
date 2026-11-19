<script setup lang="ts">
import { Button, Checkbox } from "@hero-ui-vue/vue";

const handleSubmit = (e: Event) => {
  e.preventDefault();
  const formData = new FormData(e.target as HTMLFormElement);
  alert(`Form submitted with:\n${Array.from(formData.entries()).map(([key, value]) => `${key}: ${value}`).join("\n")}`);
};
</script>
<template>
    <form class="flex flex-col gap-4" @submit="handleSubmit">
      <div class="flex flex-col gap-3">
        <Checkbox name="notifications" value="on">
          <Checkbox.Content>
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            启用通知
          </Checkbox.Content>
        </Checkbox>
        <Checkbox default-selected name="newsletter" value="on">
          <Checkbox.Content>
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            订阅新闻通讯
          </Checkbox.Content>
        </Checkbox>
        <Checkbox name="marketing" value="on">
          <Checkbox.Content>
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            接收营销更新
          </Checkbox.Content>
        </Checkbox>
      </div>
      <Button class="mt-4" size="sm" type="submit" variant="primary">
        提交
      </Button>
    </form>
</template>
