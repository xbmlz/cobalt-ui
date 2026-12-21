<script setup lang="ts">
import type { Dayjs } from 'dayjs'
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
  { label: '今天', value: [formatDate(today), formatDate(today)] as [string, string] },
  { label: '本月', value: [formatDate(monthStart), formatDate(monthEnd)] as [string, string] },
]

const date = ref<string | null>('2022/09/16')
const month = ref<string | null>('2022/09')
const year = ref<string | null>('2022')
const datetime = ref<string | null>('2022/09/16 09:30')
const range = ref<[string, string] | null>(['2022/09/01', '2022/09/30'])
const disabledValue = ref<string | null>('2022/09/16')
const errorValue = ref<string | null>(null)

const disabledDate = (value: Dayjs) => value.isBefore(new Date(2022, 8, 10))
</script>

<template>
  <div class="date-scope">
    <div class="date-scope__item">
      <span class="date-scope__caption">单日期 + min / max 约束</span>
      <DatePicker
        v-model="date"
        label="日期"
        min="2022/09/01"
        max="2022/09/30"
        style="width: 100%"
      />
    </div>
    <div class="date-scope__item">
      <span class="date-scope__caption">月份（YYYY/MM）</span>
      <DatePicker
        v-model="month"
        type="month"
        label="月份"
        style="width: 100%"
      />
    </div>
    <div class="date-scope__item">
      <span class="date-scope__caption">年份（YYYY）</span>
      <DatePicker
        v-model="year"
        type="year"
        label="年份"
        style="width: 100%"
      />
    </div>
    <div class="date-scope__item">
      <span class="date-scope__caption">日期与时间（YYYY/MM/DD HH:mm）</span>
      <DatePicker
        v-model="datetime"
        type="datetime"
        label="日期时间"
        style="width: 100%"
      />
    </div>
    <div class="date-scope__item">
      <span class="date-scope__caption">日期范围 + 底栏与快捷选项</span>
      <DatePicker
        v-model="range"
        type="daterange"
        show-footer
        :shortcuts="shortcuts"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        style="width: 100%"
      />
    </div>
    <div class="date-scope__item">
      <span class="date-scope__caption">禁用日期（disabled-date）</span>
      <DatePicker
        v-model="disabledValue"
        label="仅可选 2022/09/10 及之后"
        :disabled-date="disabledDate"
        style="width: 100%"
      />
    </div>
    <div class="date-scope__item">
      <span class="date-scope__caption">尺寸与错误状态</span>
      <DatePicker
        v-model="errorValue"
        size="sm"
        error
        label="日期"
        message="日期格式不正确"
        placeholder="请选择日期"
        style="width: 100%"
      />
    </div>
  </div>
  <p class="date-scope__hint">
    同时支持日期范围双面板、正反向选择、范围悬停预览、datetimerange 合并时间列、键盘输入、清除与移动端响应式折叠。
  </p>
</template>

<style scoped>
.date-scope {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  width: 100%;
}

.date-scope__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.date-scope__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.date-scope__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
