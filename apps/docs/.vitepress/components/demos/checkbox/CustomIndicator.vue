<script setup lang="ts">
import { Checkbox } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex gap-4">
      <Checkbox default-selected name="heart">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator #default="{ isSelected }">
              <svg v-if="isSelected" fill="currentColor" view-box="0 0 24 24">
                <path d="M12.62 20.81c-.34.12-.9.12-1.24 0C8.48 19.82 2 15.69 2 8.69 2 5.6 4.49 3.1 7.56 3.1c1.82 0 3.43.88 4.44 2.24a5.53 5.53 0 0 1 4.44-2.24C19.51 3.1 22 5.6 22 8.69c0 7-6.48 11.13-9.38 12.12Z" fill="currentColor" />
              </svg>
              <template v-else>
              {{ null }}

              </template>
            </Checkbox.Indicator>
          </Checkbox.Control>
          Heart
        </Checkbox.Content>
      </Checkbox>
      <Checkbox default-selected name="plus">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator #default="{ isSelected }">
              <svg v-if="isSelected" fill="none" view-box="0 0 24 24">
                <path d="M6 12H18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
                <path d="M12 18V6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
              </svg>
              <template v-else>
              {{ null }}

              </template>
            </Checkbox.Indicator>
          </Checkbox.Control>
          Plus
        </Checkbox.Content>
      </Checkbox>
      <Checkbox is-indeterminate name="indeterminate">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator #default="{ isIndeterminate }">
              <svg v-if="isIndeterminate" stroke="currentColor" :stroke-width="3" view-box="0 0 24 24">
                <line x1="21" x2="3" y1="12" y2="12" />
              </svg>
              <template v-else>
              {{ null }}

              </template>
            </Checkbox.Indicator>
          </Checkbox.Control>
          Indeterminate
        </Checkbox.Content>
      </Checkbox>
    </div>
</template>
