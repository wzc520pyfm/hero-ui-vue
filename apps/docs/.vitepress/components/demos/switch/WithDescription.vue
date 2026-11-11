<script setup lang="ts">
import { Description, Switch } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="max-w-sm">
      <Switch>
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Public profile
        </Switch.Content>
        <Description>
          Allow others to see your profile information
        </Description>
      </Switch>
    </div>
</template>
