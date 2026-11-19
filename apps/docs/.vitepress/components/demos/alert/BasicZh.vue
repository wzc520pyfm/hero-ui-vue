<script setup lang="ts">
import { Alert, Button, CloseButton, Spinner } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="grid w-full max-w-xl gap-4">
    <Alert>
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>新功能已上线</Alert.Title>
        <Alert.Description>
          Check out our latest updates including dark mode support and improved accessibility features.
        </Alert.Description>
      </Alert.Content>
    </Alert>
    <Alert status="accent">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>有可用更新</Alert.Title>
        <Alert.Description>
          A new version of the application is available. Please refresh to get the latest features and bug fixes.
        </Alert.Description>
        <Button class="mt-2 sm:hidden" size="sm" variant="primary">刷新</Button>
      </Alert.Content>
      <Button class="hidden sm:block" size="sm" variant="primary">刷新</Button>
    </Alert>
    <Alert status="danger">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>无法连接到服务器</Alert.Title>
        <Alert.Description>
          当前遇到连接问题，请尝试以下操作：
          <ul class="mt-2 list-inside list-disc space-y-1 text-sm">
            <li>检查网络连接</li>
            <li>刷新页面</li>
            <li>清除浏览器缓存</li>
          </ul>
        </Alert.Description>
      </Alert.Content>
      <Button size="sm" variant="danger">重试</Button>
    </Alert>
    <Alert status="success">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>个人资料已更新</Alert.Title>
      </Alert.Content>
      <CloseButton />
    </Alert>
    <Alert status="accent">
      <Alert.Indicator><Spinner size="sm" /></Alert.Indicator>
      <Alert.Content>
        <Alert.Title>正在处理你的请求</Alert.Title>
        <Alert.Description>正在同步你的数据，请稍候，这可能需要一点时间。</Alert.Description>
      </Alert.Content>
    </Alert>
    <Alert status="warning">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>计划维护</Alert.Title>
        <Alert.Description>
          Our services will be unavailable on Sunday, March 15th from 2:00 AM to 6:00 AM UTC for scheduled maintenance.
        </Alert.Description>
      </Alert.Content>
    </Alert>
  </div>
</template>
