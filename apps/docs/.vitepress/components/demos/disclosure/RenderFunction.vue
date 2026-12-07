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
        <Button slot="trigger" variant="secondary"><QrCodeIcon />Preview HeroUI Native<Disclosure.Indicator /></Button>
      </Disclosure.Heading>
      <Disclosure.Content data-custom="bar">
        <Disclosure.Body class="shadow-panel flex flex-col items-center rounded-3xl bg-surface p-4 text-center">
          <p class="text-sm text-muted">Scan this QR code with your camera app to preview the HeroUI native components.</p>
          <img
            alt="Expo Go QR Code"
            class="aspect-square w-full max-w-54 object-cover"
            src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/images/qr-code-native.png"
          />
          <p class="text-sm text-muted">Expo must be installed on your device.</p>
          <Button class="mt-4" variant="primary"><AppleIcon />Download on App Store</Button>
        </Disclosure.Body>
      </Disclosure.Content>
    </Disclosure>
  </div>
</template>
