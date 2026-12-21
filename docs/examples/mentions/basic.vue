<script setup lang="ts">
import { Mentions } from '@universe-ui/vue'
import { ref } from 'vue'

const value = ref('')
const options = [
  { value: 'linan', label: '林安' },
  { value: 'zhouzhou', label: '周舟' },
  { value: 'chenmo', label: '陈默' },
]
</script>

<template>
  <Mentions
    v-model="value"
    :options="options"
    placeholder="输入 @ 提及成员"
    label="协作者"
  />
</template>
