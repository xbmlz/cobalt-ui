<script setup lang="ts">
import { DatePicker } from '@universe-ui/vue'
import { ref } from 'vue'

const date = ref<string | null>('2022/09/28')
const range = ref<[string, string] | null>(['2022/03/16', '2022/04/13'])
</script>

<template>
  <div class="date-usage">
    <div class="date-usage__grid">
      <div class="date-usage__item">
        <DatePicker
          v-model="date"
          label="日期（默认 YYYY/MM/DD）"
          clearable
          style="width: 280px"
        />
        <span class="date-usage__caption">
          单日期：点击日期后立即提交并收起
        </span>
      </div>
      <div class="date-usage__item">
        <DatePicker
          v-model="range"
          type="daterange"
          show-footer
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          style="width: 320px"
        />
        <span class="date-usage__caption">
          日期范围：建议开启 show-footer，通过「确定」提交，点击面板外取消
        </span>
      </div>
    </div>
    <p class="date-usage__hint">
      只需要选择一个时间点时使用 DatePicker；只需要时间值使用 TimePicker；选项很少或需要固定范围时优先使用 Select。
    </p>
  </div>
</template>

<style scoped>
.date-usage {
  width: 100%;
}

.date-usage__grid {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 24px;
}

.date-usage__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.date-usage__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.date-usage__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
