<script setup lang="ts">
import { Button, Switch, SwitchGroup } from "@hero-ui-vue/vue";

const handleSubmit = (e: Event) => {
  e.preventDefault();
  const formData = new FormData(e.target as HTMLFormElement);
  alert(`Form submitted with:\n${Array.from(formData.entries()).map(([key, value]) => `${key}: ${value}`).join("\n")}`);
};
</script>
<template>
    <form class="flex flex-col gap-4" @submit="handleSubmit">
      <SwitchGroup>
        <Switch name="notifications" value="on">
          <Switch.Content>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            启用通知
          </Switch.Content>
        </Switch>
        <Switch default-selected name="newsletter" value="on">
          <Switch.Content>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            订阅新闻简报
          </Switch.Content>
        </Switch>
        <Switch name="marketing" value="on">
          <Switch.Content>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            接收营销更新
          </Switch.Content>
        </Switch>
      </SwitchGroup>
      <Button class="mt-4" size="sm" type="submit" variant="primary">
        Submit
      </Button>
    </form>
</template>
