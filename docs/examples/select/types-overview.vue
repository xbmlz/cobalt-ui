<script setup lang="ts">
import { Select } from '@universe-ui/vue'
import { ref } from 'vue'

const options = [
  { value: 'design', label: '设计团队' },
  { value: 'develop', label: '研发团队' },
  { value: 'pm', label: '产品团队' },
]
const descriptions: Record<string, string> = {
  design: '负责视觉规范与组件样式',
  develop: '负责组件实现与接口',
  pm: '负责需求与验收标准',
}

const basic = ref<string | null>('design')
const complex = ref<string | null>('design')
const underline = ref<string | null>('develop')
</script>

<template>
  <div class="select-types-demo">
    <Select
      v-model="basic"
      :options="options"
      label="基础选择"
    />
    <Select
      v-model="complex"
      :options="options"
      :option-lines="2"
      label="复杂内容选择"
    >
      <template #option="{ option }">
        <span class="select-types-demo__option">
          <span class="select-types-demo__title">{{ option.label }}</span>
          <span class="select-types-demo__desc">{{ descriptions[option.value] }}</span>
        </span>
      </template>
    </Select>
    <Select
      v-model="underline"
      :options="options"
      variant="underline"
      label="差异化选择框"
    />
  </div>
</template>

<style scoped>
.select-types-demo {
  display: flex;
  width: 100%;
  max-width: 320px;
  flex-direction: column;
  gap: 16px;
}

.select-types-demo__option {
  display: flex;
  min-width: 0;
  flex-direction: column;
}

.select-types-demo__title {
  color: var(--ud-color-text);
  font-size: 14px;
  line-height: 22px;
}

.select-types-demo__desc {
  overflow: hidden;
  color: var(--ud-color-text-secondary);
  font-size: 12px;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
