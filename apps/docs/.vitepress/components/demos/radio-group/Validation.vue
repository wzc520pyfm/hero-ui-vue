<script setup lang="ts">
import { ref } from "vue";
import { Button, Description, FieldError, Form, Label, Radio, RadioGroup } from "@hero-ui-vue/vue";

const message = ref(null);
</script>
<template>
    <Form class="flex flex-col gap-4" @submit="e => { e.preventDefault(); const formData = new FormData(e.currentTarget); const value = formData.get('plan-validation'); message = `Your chosen plan is: ${value}`; }">
      <RadioGroup is-required name="plan-validation">
        <Label>
          Subscription plan
        </Label>
        <Radio value="starter">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            Starter
          </Radio.Content>
          <Description>
            For side projects and small teams
          </Description>
        </Radio>
        <Radio value="pro">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            Pro
          </Radio.Content>
          <Description>
            Advanced reporting and analytics
          </Description>
        </Radio>
        <Radio value="teams">
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            Teams
          </Radio.Content>
          <Description>
            Share access with up to 10 teammates
          </Description>
        </Radio>
        <FieldError>
          Choose a subscription before continuing.
        </FieldError>
      </RadioGroup>
      <Button class="mt-2 w-fit" type="submit">
        Submit
      </Button>
      <p v-if="!!message" class="text-sm text-muted">
        {{ message }}
      </p>
    </Form>
</template>
