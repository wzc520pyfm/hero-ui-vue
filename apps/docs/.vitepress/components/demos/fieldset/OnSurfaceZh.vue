<script setup lang="ts">
import { Button, Description, FieldError, Fieldset, Form, Input, Label, Surface, TextArea, TextField } from "@hero-ui-vue/vue";
import { FloppyDisk } from "../../icons";

const validate1 = value => { if (value.length < 3) { return "姓名至少需要 3 个字符"; } return null; };
const validate2 = value => { if (value.length < 10) { return "简介至少需要 10 个字符"; } return null; };
const onSubmit = (e: Event) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const data: Record<string, string> = {};
  formData.forEach((value, key) => {
    data[key] = value.toString();
  });
  alert("表单提交成功！");
};
</script>
<template>
    <div class="flex items-center justify-center rounded-3xl bg-surface p-6">
      <Surface class="w-full min-w-[380px]">
        <Form @submit="onSubmit">
          <Fieldset class="w-full">
            <Fieldset.Legend>
              个人资料设置
            </Fieldset.Legend>
            <Description>
              更新你的个人资料信息。
            </Description>
            <Fieldset.Group>
              <TextField is-required name="name" :validate="validate1">
                <Label>
                  姓名
                </Label>
                <Input placeholder="John Doe" variant="secondary" />
                <FieldError />
              </TextField>
              <TextField is-required name="email">
                <Label>
                  邮箱
                </Label>
                <Input type="email" placeholder="john@example.com" variant="secondary" />
                <FieldError />
              </TextField>
              <TextField is-required name="bio" :validate="validate2">
                <Label>
                  简介
                </Label>
                <TextArea placeholder="介绍一下你自己…" variant="secondary" />
                <Description>
                  至少 10 个字符
                </Description>
                <FieldError />
              </TextField>
            </Fieldset.Group>
            <Fieldset.Actions>
              <Button type="submit">
                <FloppyDisk />
                保存更改
              </Button>
              <Button type="reset" variant="tertiary">
                取消
              </Button>
            </Fieldset.Actions>
          </Fieldset>
        </Form>
      </Surface>
    </div>
</template>
