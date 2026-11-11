<script setup lang="ts">
import { Accordion } from "@hero-ui-vue/vue";
import { ChevronDown, Globe, Package, PaymentMark, Receipt, RotateLeft, ShoppingBag } from "../../icons";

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
  {
    icon: Package,
    title: "How much does shipping cost?",
    content:
      "Shipping costs vary based on your location and the size of your order. We offer free shipping for orders over $50.",
  },
  {
    icon: Globe,
    title: "Do you ship internationally?",
    content:
      "Yes, we ship to most countries. Please check our shipping rates and policies for more information.",
  },
  {
    icon: RotateLeft,
    title: "How do I request a refund?",
    content:
      "If you're not satisfied with your purchase, you can request a refund within 30 days of purchase. Please contact our customer support team for assistance.",
  },
];

</script>
<template>
  <Accordion class="w-full max-w-md" variant="surface">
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
