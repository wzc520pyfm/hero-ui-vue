<script setup lang="ts">
import { ref } from "vue";
import { Button, Disclosure } from "@hero-ui-vue/vue";
import { QrCodeIcon } from "../gravity-icons";
import { AppleIcon } from "../button/icons";

const isExpanded = ref(true);
</script>
<template>
  <div class="w-full max-w-md text-center">
    <!-- Official render=(props) => <div {...props} /> is mapped to extra attrs / `as`. -->
    <Disclosure v-model:is-expanded="isExpanded" data-custom="foo">
      <Disclosure.Heading>
        <Button slot="trigger" variant="secondary"><QrCodeIcon />预览 HeroUI Native<Disclosure.Indicator /></Button>
      </Disclosure.Heading>
      <Disclosure.Content data-custom="bar">
        <Disclosure.Body class="shadow-panel flex flex-col items-center rounded-3xl bg-surface p-4 text-center">
          <p class="text-sm text-muted">使用手机相机扫描此二维码，即可预览 HeroUI Native 组件。</p>
          <img
            alt="Expo Go 二维码"
            class="aspect-square w-full max-w-54 object-cover"
            src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/images/qr-code-native.png"
          />
          <p class="text-sm text-muted">设备需已安装 Expo。</p>
          <Button class="mt-4" variant="primary"><AppleIcon /> 在 App Store 下载</Button>
        </Disclosure.Body>
      </Disclosure.Content>
    </Disclosure>
  </div>
</template>
