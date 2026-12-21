<script setup lang="ts">
import { Tab, Tabs } from '@universe-ui/vue'
import { computed, ref } from 'vue'

interface CardItem {
  value: string
  label: string
}

const line = ref('overview')
const scroll = ref('s1')
const card = ref<string | null>('tab1')
const cards = ref<CardItem[]>([
  { value: 'tab1', label: 'Tab 1' },
  { value: 'tab2', label: 'Tab 2' },
])
let next = 3

const cardLabel = computed(() => cards.value.find(item => item.value === card.value)?.label ?? '—')

function add() {
  const value = `tab${next}`
  cards.value.push({ value, label: `Tab ${next}` })
  card.value = value
  next += 1
}

function remove(value: string) {
  const index = cards.value.findIndex(item => item.value === value)
  if (index < 0)
    return
  cards.value.splice(index, 1)
  if (!cards.value.some(item => item.value === card.value))
    card.value = cards.value[Math.max(0, index - 1)]?.value ?? null
}
</script>

<template>
  <div class="tabs-anatomy">
    <div class="tabs-anatomy__block">
      <span class="tabs-anatomy__label">标签页标题、选中态指示器、分割线与徽标</span>
      <Tabs
        v-model="line"
        divider
        overflow="none"
      >
        <Tab
          value="overview"
          :badge="9"
        >
          概览
        </Tab>
        <Tab
          value="members"
          badge
        >
          成员
        </Tab>
        <Tab value="settings">
          设置
        </Tab>
      </Tabs>
    </div>
    <div class="tabs-anatomy__block">
      <span class="tabs-anatomy__label">卡片标签页的新增与关闭按钮</span>
      <Tabs
        v-model="card"
        variant="card"
        addable
        overflow="none"
        @add="add"
      >
        <Tab
          v-for="item in cards"
          :key="item.value"
          :value="item.value"
          closable
          @close="remove(item.value)"
        >
          {{ item.label }}
        </Tab>
      </Tabs>
      <div class="tabs-anatomy__panel">
        {{ cardLabel }} 内容区
      </div>
    </div>
    <div class="tabs-anatomy__block">
      <span class="tabs-anatomy__label">空间不足时的左右翻页按钮</span>
      <div class="tabs-anatomy__scroller">
        <Tabs
          v-model="scroll"
          overflow="scroll"
        >
          <Tab
            v-for="index in 8"
            :key="index"
            :value="`s${index}`"
          >
            Tab {{ index }}
          </Tab>
        </Tabs>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tabs-anatomy {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 24px;
}

.tabs-anatomy__block {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
}

.tabs-anatomy__label {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.tabs-anatomy__panel {
  box-sizing: border-box;
  min-height: 64px;
  padding: 16px;
  border: 1px solid var(--ud-color-border-card);
  border-top: 0;
  border-radius: 0 0 var(--ud-radius-s) var(--ud-radius-s);
  background: var(--ud-color-bg-surface);
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body);
  line-height: var(--ud-line-body);
}

.tabs-anatomy__scroller {
  width: 300px;
  max-width: 100%;
}
</style>
