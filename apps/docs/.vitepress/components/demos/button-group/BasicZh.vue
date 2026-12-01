<script setup lang="ts">
import { Button, ButtonGroup, Chip, Description, Dropdown, Label } from "@hero-ui-vue/vue";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CodeFork,
  Ellipsis,
  Picture,
  Pin,
  QrCode,
  Star,
  TextAlignCenter,
  TextAlignJustify,
  TextAlignLeft,
  TextAlignRight,
  ThumbsDown,
  ThumbsUp,
  Video,
} from "./icons";
</script>
<template>
  <div class="flex flex-col items-start gap-6">
    <div class="flex flex-col gap-2">
      <ButtonGroup>
        <Button>合并拉取请求</Button>
        <Dropdown>
          <Dropdown.Trigger>
            <Button is-icon-only aria-label="更多选项">
              <ButtonGroup.Separator />
              <ChevronDown />
            </Button>
          </Dropdown.Trigger>
          <Dropdown.Popover class="max-w-[290px]" placement="bottom end">
            <Dropdown.Menu>
              <Dropdown.Item
                class="flex flex-col items-start gap-1"
                id="merge"
                text-value="创建合并提交"
              >
                <Label>创建合并提交</Label>
                <Description>此分支上的所有提交都将加入基础分支</Description>
              </Dropdown.Item>
              <Dropdown.Item
                class="flex flex-col items-start gap-1"
                id="squash-and-merge"
                text-value="压缩并合并"
              >
                <Label>压缩并合并</Label>
                <Description>此分支上的 14 个提交将合并为一次提交并加入基础分支</Description>
              </Dropdown.Item>
              <Dropdown.Item
                class="flex flex-col items-start gap-1"
                id="rebase-and-merge"
                text-value="变基并合并"
              >
                <Label>变基并合并</Label>
                <Description>此分支上的 14 个提交将变基后加入基础分支</Description>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
      </ButtonGroup>
    </div>

    <div class="flex flex-col gap-2">
      <div class="flex flex-wrap gap-x-2 gap-y-4">
        <ButtonGroup variant="tertiary">
          <Button>
            <CodeFork class="size-3.5" />
            复刻
            <Chip color="accent" size="sm" variant="soft">24</Chip>
          </Button>
          <Dropdown>
            <Dropdown.Trigger>
              <Button is-icon-only aria-label="更多复刻选项">
                <ButtonGroup.Separator />
                <ChevronDown />
              </Button>
            </Dropdown.Trigger>
          </Dropdown>
        </ButtonGroup>
        <ButtonGroup variant="tertiary">
          <Button is-icon-only aria-label="显示二维码">
            <QrCode />
          </Button>
          <Button>
            <ButtonGroup.Separator />
            扫码支付
          </Button>
        </ButtonGroup>
        <ButtonGroup variant="tertiary">
          <Button>
            <ThumbsUp />
            <span class="text-xs font-semibold">2.4K</span>
          </Button>
          <Button is-icon-only aria-label="点踩">
            <ButtonGroup.Separator />
            <ThumbsDown />
          </Button>
        </ButtonGroup>
        <ButtonGroup variant="tertiary">
          <Button>
            <Star class="size-3.5" />
            星标
          </Button>
          <Button class="px-2">
            <ButtonGroup.Separator />
            <Chip color="accent" size="sm" variant="soft">104</Chip>
          </Button>
        </ButtonGroup>
        <ButtonGroup variant="tertiary">
          <Button>
            <Pin />
            已置顶
          </Button>
          <Dropdown>
            <Dropdown.Trigger>
              <Button is-icon-only aria-label="更多置顶选项">
                <ButtonGroup.Separator />
                <ChevronDown />
              </Button>
            </Dropdown.Trigger>
          </Dropdown>
        </ButtonGroup>
      </div>
    </div>

    <div class="flex flex-col gap-2">
      <ButtonGroup variant="tertiary">
        <Button>
          <ChevronLeft />
          上一页
        </Button>
        <Button>
          <ButtonGroup.Separator />
          下一页
          <ChevronRight />
        </Button>
      </ButtonGroup>
    </div>

    <div class="flex flex-col gap-2">
      <ButtonGroup variant="tertiary">
        <Button>
          <Picture />
          照片
        </Button>
        <Button>
          <ButtonGroup.Separator />
          <Video />
          视频
        </Button>
        <Button is-icon-only aria-label="更多选项">
          <ButtonGroup.Separator />
          <Ellipsis />
        </Button>
      </ButtonGroup>
    </div>

    <div class="flex flex-col gap-2">
      <ButtonGroup variant="tertiary">
        <Button>左对齐</Button>
        <Button>
          <ButtonGroup.Separator />
          居中
        </Button>
        <Button>
          <ButtonGroup.Separator />
          右对齐
        </Button>
      </ButtonGroup>
    </div>

    <div class="flex flex-col gap-2">
      <ButtonGroup variant="tertiary">
        <Button is-icon-only aria-label="左对齐">
          <TextAlignLeft />
        </Button>
        <Button is-icon-only aria-label="居中对齐">
          <ButtonGroup.Separator />
          <TextAlignCenter />
        </Button>
        <Button is-icon-only aria-label="右对齐">
          <ButtonGroup.Separator />
          <TextAlignRight />
        </Button>
        <Button is-icon-only aria-label="两端对齐">
          <ButtonGroup.Separator />
          <TextAlignJustify />
        </Button>
      </ButtonGroup>
    </div>
  </div>
</template>
