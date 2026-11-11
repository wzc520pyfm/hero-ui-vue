<script setup lang="ts">
import { Checkbox, CheckboxGroup, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <CheckboxGroup name="features">
      <Label>
        Features
      </Label>
      <Description>
        Select the features you want
      </Description>
      <Checkbox value="notifications">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator #default="{ isSelected }">
              <svg v-if="isSelected" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" :stroke-width="2" view-box="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
              <template v-else>
              {{ null }}

              </template>
            </Checkbox.Indicator>
          </Checkbox.Control>
          Email notifications
        </Checkbox.Content>
        <Description>
          Receive updates via email
        </Description>
      </Checkbox>
      <Checkbox value="newsletter">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator #default="{ isSelected }">
              <svg v-if="isSelected" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" :stroke-width="2" view-box="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
              <template v-else>
              {{ null }}

              </template>
            </Checkbox.Indicator>
          </Checkbox.Control>
          Newsletter
        </Checkbox.Content>
        <Description>
          Get weekly newsletters
        </Description>
      </Checkbox>
    </CheckboxGroup>
</template>
