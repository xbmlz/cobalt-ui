<script setup lang="ts">
import { ScrollBar } from '@universe-ui/vue'

const rows = Array.from({ length: 10 }, (_, index) => `内容项 ${index + 1}`)
</script>

<template>
  <div class="scroll-states">
    <div class="scroll-states__panel">
      <span class="scroll-states__title">通用型</span>
      <ScrollBar
        always
        class="scroll-states__box"
      >
        <div class="scroll-states__list">
          <div
            v-for="row in rows"
            :key="row"
            class="scroll-states__row"
          >
            {{ row }}
          </div>
        </div>
      </ScrollBar>
      <span class="scroll-states__desc">
        轨道热区 11px，滑块可见宽 7px（四周 2px 内边距），最小长度 24px。
      </span>
    </div>
    <div class="scroll-states__panel">
      <span class="scroll-states__title">描边型</span>
      <ScrollBar
        styled
        always
        class="scroll-states__box scroll-states__box--dark"
      >
        <div class="scroll-states__list">
          <div
            v-for="row in rows"
            :key="row"
            class="scroll-states__row scroll-states__row--dark"
          >
            {{ row }}
          </div>
        </div>
      </ScrollBar>
      <span class="scroll-states__desc">
        滑块可见宽 9px（7px 填充 + 1px 描边），最小长度 24px。
      </span>
    </div>
    <p class="scroll-states__hint">
      将指针悬停在滑块上查看 Hover 加深效果，按住拖动查看 Pressed 状态；仅滚动内容时滑块保持 Normal 态。
    </p>
  </div>
</template>

<style scoped>
.scroll-states {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.scroll-states__panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
}

.scroll-states__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}

.scroll-states__box {
  height: 180px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.scroll-states__box--dark {
  background: var(--ud-color-bg-inverse);
  border-color: var(--ud-color-bg-inverse);
}

.scroll-states__list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 18px 10px 10px;
}

.scroll-states__row {
  flex: none;
  min-height: 32px;
  padding: 0 10px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: 32px;
  background: var(--ud-color-bg-1);
  border-radius: var(--ud-radius-s);
}

.scroll-states__row--dark {
  color: var(--ud-color-white-a80);
  background: var(--ud-color-white-a10);
}

.scroll-states__desc,
.scroll-states__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.scroll-states__hint {
  grid-column: 1 / -1;
}
</style>
