<script setup lang="ts">
import { ref } from "vue";
import { Button, Disclosure, DisclosureGroup, Separator, useDisclosureGroupNavigation } from "@hero-ui-vue/vue";
import { ChevronDown, ChevronUp } from "../../icons";

const expandedKeys = ref(new Set<string | number>(["preview"]));
const itemIds = ["preview", "download"];
const { isNextDisabled, isPrevDisabled, onNext, onPrevious } = useDisclosureGroupNavigation({
  expandedKeys,
  itemIds,
  onExpandedChange: (keys) => {
    expandedKeys.value = keys;
  },
});
</script>
<template>
  <div class="w-full max-w-md">
    <div class="flex flex-col gap-4 rounded-3xl p-4">
      <div class="mb-2 flex items-center justify-between">
        <h3 class="text-lg font-semibold">HeroUI Native</h3>
        <div class="flex gap-2">
          <Button
            aria-label="上一个折叠项"
            :is-disabled="isPrevDisabled"
            size="sm"
            variant="secondary"
            @press="onPrevious"
          >
            <ChevronUp class="size-4" />
          </Button>
          <Button
            aria-label="下一个折叠项"
            :is-disabled="isNextDisabled"
            size="sm"
            variant="secondary"
            @press="onNext"
          >
            <ChevronDown class="size-4" />
          </Button>
        </div>
      </div>
      <DisclosureGroup v-model:expanded-keys="expandedKeys">
        <Disclosure id="preview" aria-label="预览 HeroUI Native">
          <Disclosure.Heading>
            <Button
              slot="trigger"
              :variant="expandedKeys.has('preview') ? 'secondary' : 'tertiary'"
              :class="['w-full border-none', { 'bg-transparent': !expandedKeys.has('preview') }]"
            >
              <div class="flex w-full items-center justify-start gap-2">预览 HeroUI Native</div>
              <Disclosure.Indicator class="text-muted" />
            </Button>
          </Disclosure.Heading>
          <Disclosure.Content>
            <Disclosure.Body class="mx-2 flex flex-col items-center gap-2 p-4 text-center">
              <p class="text-sm text-muted">
                使用手机相机扫描此二维码，即可预览 HeroUI Native 组件。
              </p>
              <Button class="mt-4" variant="primary">在 Expo
                  Go 预览</Button>
            </Disclosure.Body>
          </Disclosure.Content>
        </Disclosure>
        <Separator class="my-2" />
        <Disclosure id="download">
          <Disclosure.Heading aria-label="下载 HeroUI Native">
            <Button
              slot="trigger"
              :variant="expandedKeys.has('download') ? 'secondary' : 'tertiary'"
              :class="['w-full border-none', { 'bg-transparent': !expandedKeys.has('download') }]"
            >
              <div class="flex w-full items-center justify-start gap-2">下载 HeroUI Native</div>
              <Disclosure.Indicator class="text-muted" />
            </Button>
          </Disclosure.Heading>
          <Disclosure.Content>
            <Disclosure.Body class="mx-2 flex flex-col items-center gap-2 p-4 text-center">
              <p class="text-sm text-muted">
                Download the HeroUI native app to explore our mobile components on your device.
              </p>
              <Button class="mt-4" variant="primary">在 App Store 下载</Button>
            </Disclosure.Body>
          </Disclosure.Content>
        </Disclosure>
      </DisclosureGroup>
    </div>
  </div>
</template>
