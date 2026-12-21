<script setup lang="ts">
import { Input, InputArea, InputNumber } from '@universe-ui/vue'
import { ref } from 'vue'

const name = ref('林安')
const count = ref(4)
const note = ref('')
</script>

<template>
  <div class="input-types-demo">
    <Input
      v-model="name"
      label="基础输入框"
      placeholder="请输入姓名"
    />
    <InputNumber
      v-model="count"
      label="数字输入框"
      :min="0"
      :max="10"
    />
    <InputArea
      v-model="note"
      autosize
      label="长文本输入框"
      placeholder="请输入备注"
    />
  </div>
</template>

<style scoped>
.input-types-demo {
  display: grid;
  width: 100%;
  max-width: 520px;
  gap: 16px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.input-types-demo > :last-child {
  grid-column: 1 / -1;
}
</style>
