<script setup lang="ts">
import { ref } from "vue";
import { Button, Modal, Radio, RadioGroup } from "@hero-ui-vue/vue";

const scroll = ref<"inside" | "outside">("inside");
</script>
<template>
  <div class="flex flex-col gap-4">
    <RadioGroup v-model="scroll" orientation="horizontal">
      <Radio value="inside">
        <Radio.Content>
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>内部</Radio.Content>
      </Radio>
      <Radio value="outside">
        <Radio.Content>
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>外部</Radio.Content>
      </Radio>
    </RadioGroup>

    <Modal>
      <Button variant="secondary">打开模态框（{{ scroll.charAt(0).toUpperCase() + scroll.slice(1) }})</Button>
      <Modal.Backdrop>
        <Modal.Container :scroll="scroll">
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.Header>
              <Modal.Heading>{{ scroll === "inside" ? "滚动：内部" : "滚动：外部" }}</Modal.Heading>
              <p class="text-sm leading-5 text-muted">对比滚动行为——内部在模态框内滚动内容，外部允许页面滚动</p>
            </Modal.Header>
            <Modal.Body>
              <p v-for="i in 30" :key="i" class="mb-3">段落 {{ i }}： Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam.</p>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary">取消</Button>
              <Button slot="close">确认</Button>
            </Modal.Footer>
            <Modal.CloseTrigger />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  </div>
</template>
