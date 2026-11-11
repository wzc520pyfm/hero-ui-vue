<script setup lang="ts">
import { Checkbox, CheckboxGroup, Description, Label } from "@hero-ui-vue/vue";
import { Bell, Comment, Envelope } from "../../icons";

function clsx(...args) {
  return args.flat(Infinity).filter(Boolean).join(" ");
}
const addOns = [{
  description: "Receive updates via email",
  icon: Envelope,
  title: "Email Notifications",
  value: "email"
}, {
  description: "Get instant SMS notifications",
  icon: Comment,
  title: "SMS Alerts",
  value: "sms"
}, {
  description: "Browser and mobile push alerts",
  icon: Bell,
  title: "Push Notifications",
  value: "push"
}];
</script>
<template>
    <div class="flex w-full flex-col items-center gap-10 px-4 py-8">
      <section class="flex w-full min-w-[320px] flex-col gap-4">
        <CheckboxGroup name="notification-preferences">
          <Label>
            Notification preferences
          </Label>
          <Description>
            Choose how you want to receive updates
          </Description>
          <div class="flex flex-col gap-2">
            <Checkbox v-for="addon in addOns" :key="addon.value" :value="addon.value" variant="secondary">
              <Checkbox.Content :class="clsx('group relative flex w-full flex-row items-start justify-start gap-4 rounded-3xl bg-surface px-5 py-4 transition-all', 'data-[selected=true]:bg-accent/10')">
                <Checkbox.Control class="absolute end-4 top-3 size-5 rounded-full before:rounded-full">
                  <Checkbox.Indicator />
                </Checkbox.Control>
                <component :is="addon.icon" class="size-5 text-accent-soft-foreground" />
                <div class="flex flex-col gap-1">
                  <span>
                    {{ addon.title }}
                  </span>
                  <Description>
                    {{ addon.description }}
                  </Description>
                </div>
              </Checkbox.Content>
            </Checkbox>
          </div>
        </CheckboxGroup>
      </section>
    </div>
</template>
