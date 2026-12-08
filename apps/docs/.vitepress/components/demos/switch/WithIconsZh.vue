<script setup lang="ts">
import { Switch } from "@hero-ui-vue/vue";
import {
  BellFillIcon as BellFill,
  BellSlashIcon as BellSlash,
  CheckIcon as Check,
  MicrophoneIcon as Microphone,
  MicrophoneSlashIcon as MicrophoneSlash,
  MoonIcon as Moon,
  PowerIcon as Power,
  SunIcon as Sun,
  VolumeFillIcon as VolumeFill,
  VolumeSlashFillIcon as VolumeSlashFill,
} from "../gravity-icons";

const icons = {
  check: {
    off: Power,
    on: Check,
    selectedControlClass: "bg-green-500/80",
  },
  darkMode: {
    off: Moon,
    on: Sun,
    selectedControlClass: "",
  },
  microphone: {
    off: Microphone,
    on: MicrophoneSlash,
    selectedControlClass: "bg-red-500/80",
  },
  notification: {
    off: BellSlash,
    on: BellFill,
    selectedControlClass: "bg-purple-500/80",
  },
  volume: {
    off: VolumeFill,
    on: VolumeSlashFill,
    selectedControlClass: "bg-blue-500/80",
  },
};
</script>
<template>
  <div class="flex gap-3">
    <Switch
      v-for="([key, value]) in Object.entries(icons)"
      :key="key"
      default-selected
      :aria-label="key"
      size="lg"
      #default="{ isSelected }"
    >
      <Switch.Content>
        <Switch.Control :class="isSelected ? value.selectedControlClass : ''">
          <Switch.Thumb>
            <Switch.Icon>
              <component v-if="isSelected" :is="value.on" class="size-3 text-inherit opacity-100" />
              <component v-else :is="value.off" class="size-3 text-inherit opacity-70" />
            </Switch.Icon>
          </Switch.Thumb>
        </Switch.Control>
      </Switch.Content>
    </Switch>
  </div>
</template>
