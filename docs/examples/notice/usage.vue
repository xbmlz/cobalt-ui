<script setup lang="ts">
import { Button, Notice } from '@universe-ui/vue'
import { ref } from 'vue'

const open = ref(true)
</script>

<template>
  <div class="ud-demo-col">
    <Button
      v-if="!open"
      size="sm"
      @click="open = true"
    >
      重新显示
    </Button>
    <Notice
      v-model:open="open"
      closable
      content="当前工作区已启用双因素认证，请确保管理员已绑定验证器。"
    />
  </div>
</template>
