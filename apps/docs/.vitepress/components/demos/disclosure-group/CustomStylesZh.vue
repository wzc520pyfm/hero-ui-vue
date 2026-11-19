<script setup lang="ts">
import { Button, Disclosure, DisclosureGroup, Separator } from "@hero-ui-vue/vue";
</script>
<template>
  <DisclosureGroup class="w-full max-w-sm rounded-xl bg-default-soft p-2">
    <Disclosure id="billing">
      <Disclosure.Heading>
        <Button class="w-full justify-between" slot="trigger" variant="ghost">
          账单
          <Disclosure.Indicator class="text-muted" />
        </Button>
      </Disclosure.Heading>
      <Disclosure.Content>
        <Disclosure.Body class="text-sm text-muted">发票将于每月 1 日开具。</Disclosure.Body>
      </Disclosure.Content>
    </Disclosure>
    <Separator class="my-1" />
    <Disclosure id="support">
      <Disclosure.Heading>
        <Button class="w-full justify-between" slot="trigger" variant="ghost">
          支持
          <Disclosure.Indicator class="text-muted" />
        </Button>
      </Disclosure.Heading>
      <Disclosure.Content>
        <Disclosure.Body class="text-sm text-muted">
          请通过 help@heroui.com 联系我们。通常会在一个工作日内回复。
        </Disclosure.Body>
      </Disclosure.Content>
    </Disclosure>
  </DisclosureGroup>
</template>
