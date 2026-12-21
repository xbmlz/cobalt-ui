<script setup lang="ts">
import { ScrollBar } from '@universe-ui/vue'

const rows = Array.from({ length: 8 }, (_, index) => `内容 ${index + 1}`)
const wideCells = Array.from({ length: 6 }, (_, index) => `列 ${index + 1} · 宽内容`)
</script>

<template>
  <div class="scroll-scope">
    <div class="scroll-scope__panel">
      <span class="scroll-scope__title">垂直 · 常驻</span>
      <ScrollBar
        always
        class="scroll-scope__box"
      >
        <div class="scroll-scope__list">
          <div
            v-for="row in rows"
            :key="row"
            class="scroll-scope__row"
          >
            {{ row }}
          </div>
        </div>
      </ScrollBar>
    </div>
    <div class="scroll-scope__panel">
      <span class="scroll-scope__title">水平</span>
      <ScrollBar
        axis="horizontal"
        always
        class="scroll-scope__box scroll-scope__box--short"
      >
        <div class="scroll-scope__strip">
          <span
            v-for="cell in wideCells"
            :key="cell"
            class="scroll-scope__cell"
          >
            {{ cell }}
          </span>
        </div>
      </ScrollBar>
    </div>
    <div class="scroll-scope__panel">
      <span class="scroll-scope__title">双轴</span>
      <ScrollBar
        axis="both"
        always
        class="scroll-scope__box"
      >
        <div class="scroll-scope__grid">
          <template
            v-for="row in rows"
            :key="row"
          >
            <span
              v-for="cell in wideCells"
              :key="`${row}-${cell}`"
              class="scroll-scope__cell"
            >
              {{ cell }}
            </span>
          </template>
        </div>
      </ScrollBar>
    </div>
    <div class="scroll-scope__panel">
      <span class="scroll-scope__title">描边型 · 深色</span>
      <ScrollBar
        styled
        always
        class="scroll-scope__box scroll-scope__box--dark"
      >
        <div class="scroll-scope__list">
          <div
            v-for="row in rows"
            :key="row"
            class="scroll-scope__row scroll-scope__row--dark"
          >
            {{ row }}
          </div>
        </div>
      </ScrollBar>
    </div>
    <div class="scroll-scope__panel">
      <span class="scroll-scope__title">原生滚动条</span>
      <ScrollBar
        native
        class="scroll-scope__box"
      >
        <div class="scroll-scope__list">
          <div
            v-for="row in rows"
            :key="row"
            class="scroll-scope__row"
          >
            {{ row }}
          </div>
        </div>
      </ScrollBar>
    </div>
  </div>
</template>

<style scoped>
.scroll-scope {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.scroll-scope__panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
}

.scroll-scope__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}

.scroll-scope__box {
  height: 150px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.scroll-scope__box--short {
  height: 96px;
}

.scroll-scope__box--dark {
  background: var(--ud-color-bg-inverse);
  border-color: var(--ud-color-bg-inverse);
}

.scroll-scope__list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 18px 10px 10px;
}

.scroll-scope__row {
  flex: none;
  min-height: 28px;
  padding: 0 8px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: 28px;
  background: var(--ud-color-bg-1);
  border-radius: var(--ud-radius-s);
}

.scroll-scope__row--dark {
  color: var(--ud-color-white-a80);
  background: var(--ud-color-white-a10);
}

.scroll-scope__strip {
  display: flex;
  gap: 6px;
  width: max-content;
  padding: 10px 10px 22px;
}

.scroll-scope__grid {
  display: grid;
  width: max-content;
  grid-template-columns: repeat(6, auto);
  gap: 6px;
  padding: 10px 18px 20px 10px;
}

.scroll-scope__cell {
  padding: 4px 10px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: 20px;
  white-space: nowrap;
  background: var(--ud-color-bg-1);
  border-radius: var(--ud-radius-s);
}
</style>
