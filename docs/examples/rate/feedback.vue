<script setup lang="ts">
import { ThumbsDown, ThumbsUp } from '@icon-park/vue-next'
import { ref } from 'vue'

type Feedback = 'up' | 'down' | null

const value = ref<Feedback>(null)
const labels: Record<Exclude<Feedback, null>, string> = {
  up: '好评',
  down: '差评',
}

function pick(next: Exclude<Feedback, null>) {
  value.value = value.value === next
    ? null
    : next
}
</script>

<template>
  <div class="rate-feedback">
    <div class="rate-feedback__question">
      这个功能是否符合你的预期？
    </div>
    <div
      class="rate-feedback__actions"
      role="group"
      aria-label="好评差评"
    >
      <button
        type="button"
        class="rate-feedback__button"
        :class="{ 'is-selected': value === 'up' }"
        :aria-pressed="value === 'up'"
        @click="pick('up')"
      >
        <ThumbsUp
          theme="filled"
          :size="16"
        />
        <span>好评</span>
      </button>
      <button
        type="button"
        class="rate-feedback__button"
        :class="{ 'is-selected': value === 'down' }"
        :aria-pressed="value === 'down'"
        @click="pick('down')"
      >
        <ThumbsDown
          theme="filled"
          :size="16"
        />
        <span>差评</span>
      </button>
    </div>
    <p class="rate-feedback__status">
      {{ value ? `已选择：${labels[value]}（再次点击可取消）` : '尚未选择，点击按钮即可给出快捷反馈。' }}
    </p>
    <p class="rate-feedback__note">
      以上使用现有样式变量与图标组合实现；独立的好评差评组件尚未提供。
    </p>
  </div>
</template>

<style scoped>
.rate-feedback {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.rate-feedback__question {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body);
  line-height: var(--ud-line-body);
}

.rate-feedback__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.rate-feedback__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  box-sizing: border-box;
  min-width: 112px;
  height: 36px;
  padding: 0 16px;
  color: var(--ud-color-text);
  font: inherit;
  font-size: var(--ud-font-size-body);
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-s);
  cursor: pointer;
}

.rate-feedback__button:hover {
  background: var(--ud-color-bg-2);
}

.rate-feedback__button.is-selected {
  color: var(--ud-color-brand-text);
  background: var(--ud-color-brand-subtle);
  border-color: var(--ud-color-brand);
}

.rate-feedback__status,
.rate-feedback__note {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.rate-feedback__note {
  color: var(--ud-color-text-placeholder);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
