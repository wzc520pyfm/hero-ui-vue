<script setup lang="ts">
import { Accordion } from "@hero-ui-vue/vue";
import { ChevronDown, PaymentMark, Receipt, ShoppingBag } from "../../icons";

const items = [
  {
    icon: ShoppingBag,
    title: "How do I place an order?",
    content:
      "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide shipping and payment information to complete your purchase.",
  },
  {
    icon: Receipt,
    title: "Can I modify or cancel my order?",
    content:
      "Yes, you can modify or cancel your order before it's shipped. Once your order is processed, you can't make changes.",
  },
  {
    icon: PaymentMark,
    title: "What payment methods do you accept?",
    content: "We accept all major credit cards, including Visa, Mastercard, and American Express.",
  },
];
</script>
<template>
  <Accordion hide-separator class="w-full max-w-md">
    <Accordion.Item v-for="(item, index) in items" :key="index">
      <Accordion.Heading>
        <Accordion.Trigger>
          <span v-if="item.icon" class="me-3 size-4 shrink-0 text-muted">
            <component :is="item.icon" />
          </span>
          {{ item.title }}
          <Accordion.Indicator>
            <ChevronDown />
          </Accordion.Indicator>
        </Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body>{{ item.content }}</Accordion.Body>
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion>
</template>
