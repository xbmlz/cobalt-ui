<script setup lang="ts">
import { ScrollBar } from '@universe-ui/vue'
import { ref } from 'vue'

const columns = ['模块', '负责人', '状态', '更新时间']
const rows = Array.from({ length: 14 }, (_, index) => [
  `服务模块 ${index + 1}`,
  ['林舟', '周禾', '陈屿', '许宁'][index % 4],
  index % 3 === 0
    ? '进行中'
    : index % 3 === 1
      ? '已发布'
      : '待评审',
  `03-${String((index % 9) + 1).padStart(2, '0')}`,
])

const position = ref({ top: 0, left: 0 })

function onScroll(event: Event) {
  const target = event.target as HTMLElement
  position.value = {
    top: Math.round(target.scrollTop),
    left: Math.round(target.scrollLeft),
  }
}
</script>

<template>
  <div class="scroll-interaction">
    <div class="scroll-interaction__bar">
      <span class="scroll-interaction__hint">
        滚轮滚动内容，拖动滑块或点击轨道跳转；双轴轨道在右下角各让出 11px，互不交叉。
      </span>
      <span class="scroll-interaction__readout">
        scrollTop {{ position.top }}px / scrollLeft {{ position.left }}px
      </span>
    </div>
    <div
      class="scroll-interaction__wrap"
      @scroll.capture="onScroll"
    >
      <ScrollBar
        axis="both"
        always
        class="scroll-interaction__box"
      >
        <table class="scroll-interaction__table">
          <thead>
            <tr>
              <th
                v-for="column in columns"
                :key="column"
              >
                {{ column }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in rows"
              :key="row[0]"
            >
              <td
                v-for="cell in row"
                :key="cell"
              >
                {{ cell }}
              </td>
            </tr>
          </tbody>
        </table>
      </ScrollBar>
    </div>
  </div>
</template>

<style scoped>
.scroll-interaction {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 8px;
}

.scroll-interaction__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.scroll-interaction__hint,
.scroll-interaction__readout {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.scroll-interaction__readout {
  font-variant-numeric: tabular-nums;
}

.scroll-interaction__box {
  height: 240px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.scroll-interaction__table {
  width: 760px;
  border-collapse: separate;
  border-spacing: 0;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
}

.scroll-interaction__table th,
.scroll-interaction__table td {
  min-width: 180px;
  padding: 10px 16px;
  text-align: left;
  white-space: nowrap;
  border-bottom: 1px solid var(--ud-color-border-card);
}

.scroll-interaction__table th {
  position: sticky;
  top: 0;
  color: var(--ud-color-text-secondary);
  font-weight: var(--ud-font-weight-medium);
  background: var(--ud-color-bg-1);
}
</style>
