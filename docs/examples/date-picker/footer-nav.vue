<script setup lang="ts">
import { DatePicker } from '@universe-ui/vue'
import { ref } from 'vue'

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function formatDate(date: Date) {
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())}`
}

const today = new Date()
const monthStart = new Date(today.getFullYear(), today.getMonth(), 1)
const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0)

const shortcuts = [
  { label: '今天', value: formatDate(today) },
  { label: '本月初', value: formatDate(monthStart) },
  { label: '本月末', value: formatDate(monthEnd) },
]

const date = ref<string | null>(formatDate(today))
const month = ref<string | null>(null)
</script>

<template>
  <div class="date-footer-nav">
    <div class="date-footer-nav__fields">
      <div class="date-footer-nav__field">
        <DatePicker
          v-model="date"
          show-footer
          :shortcuts="shortcuts"
          label="日期（底栏与快捷选项）"
          style="width: 300px"
        />
        <span class="date-footer-nav__value">{{ date ?? '未选择' }}</span>
      </div>
      <DatePicker
        v-model="month"
        type="month"
        label="月份面板"
        style="width: 240px"
      />
    </div>
    <p class="date-footer-nav__hint">
      点击月份标题可切换到月份面板，再点击切换到年份面板；左右箭头切换月份，年份面板内左右箭头按十年切换。
      开启 show-footer 后显示底栏：「今天」定位到今天，快捷选项配合「确定」提交。
    </p>
  </div>
</template>

<style scoped>
.date-footer-nav {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.date-footer-nav__fields {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 24px;
}

.date-footer-nav__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.date-footer-nav__value,
.date-footer-nav__hint {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.date-footer-nav__hint {
  margin: 0;
}
</style>
