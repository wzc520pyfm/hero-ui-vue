<script setup lang="ts">
import { ref } from "vue";
import { Button, Disclosure, DisclosureGroup, Separator } from "@hero-ui-vue/vue";
import { ExpoIcon, QrCodeIcon } from "../gravity-icons";
import { AppleIcon } from "../button/icons";

const expandedKeys = ref(new Set<string | number>(["preview"]));
</script>
<template>
  <div class="w-full max-w-md">
    <div class="flex flex-col gap-4 bg-transparent p-4">
      <DisclosureGroup v-model:expanded-keys="expandedKeys">
        <Disclosure id="preview" aria-label="Preview HeroUI Native">
          <Disclosure.Heading>
            <Button
              slot="trigger"
              :variant="expandedKeys.has('preview') ? 'secondary' : 'tertiary'"
              :class="['w-full border-none', { 'bg-transparent': !expandedKeys.has('preview') }]"
            >
              <div class="flex w-full items-center justify-start gap-2"><QrCodeIcon />Preview HeroUI Native</div>
              <Disclosure.Indicator class="text-muted" />
            </Button>
          </Disclosure.Heading>
          <Disclosure.Content>
            <Disclosure.Body class="mx-2 flex flex-col items-center gap-2 p-4 text-center">
              <p class="text-sm text-muted">Scan this QR code with your camera app to preview the HeroUI native components.</p>
              <img
                alt="Expo Go QR Code"
                class="aspect-square w-full max-w-54 object-cover"
                src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/images/qr-code-native.png"
              />
              <p class="text-sm text-muted">Expo must be installed on your device.</p>
              <Button class="mt-4" variant="primary"><ExpoIcon class="[&_path]:fill-accent-foreground" />Preview on Expo Go</Button>
            </Disclosure.Body>
          </Disclosure.Content>
        </Disclosure>
        <Separator class="my-2" />
        <Disclosure id="download">
          <Disclosure.Heading aria-label="Download HeroUI Native">
            <Button
              slot="trigger"
              :variant="expandedKeys.has('download') ? 'secondary' : 'tertiary'"
              :class="['w-full border-none', { 'bg-transparent': !expandedKeys.has('download') }]"
            >
              <div class="flex w-full items-center justify-start gap-2"><AppleIcon />Download App</div>
              <Disclosure.Indicator class="text-muted" />
            </Button>
          </Disclosure.Heading>
          <Disclosure.Content>
            <Disclosure.Body class="mx-2 flex flex-col items-center gap-2 p-4 text-center">
              <p class="text-sm text-muted">Download the HeroUI native app to explore our mobile components directly on your device.</p>
              <img
                alt="App Store QR Code"
                class="aspect-square w-full max-w-54 object-cover"
                src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/images/qr-code-native.png"
              />
              <p class="text-sm text-muted">Available on iOS and Android devices.</p>
              <Button class="mt-4" variant="primary"><AppleIcon />Download on App Store</Button>
            </Disclosure.Body>
          </Disclosure.Content>
        </Disclosure>
      </DisclosureGroup>
    </div>
  </div>
</template>
