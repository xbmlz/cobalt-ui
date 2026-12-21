<script setup lang="ts">
import { Spin } from '@universe-ui/vue'
</script>

<template>
  <div class="spin-a11y">
    <div class="spin-a11y__panel">
      <span class="spin-a11y__title">label 作为名称</span>
      <div class="spin-a11y__stage">
        <Spin label="正在保存草稿" />
      </div>
      <span class="spin-a11y__desc">未提供 tip 时，指示器以 label 作为 aria-label。</span>
    </div>
    <div class="spin-a11y__panel">
      <span class="spin-a11y__title">tip 即说明</span>
      <div class="spin-a11y__stage">
        <Spin tip="正在同步数据…" />
      </div>
      <span class="spin-a11y__desc">提供 tip 时，描述文案本身作为加载状态的说明。</span>
    </div>
    <div class="spin-a11y__panel">
      <span class="spin-a11y__title">蒙层模式</span>
      <Spin
        spinning
        tip="正在刷新"
      >
        <div class="spin-a11y__content">
          <span class="spin-a11y__content-title">订单概览</span>
          <span class="spin-a11y__content-text">容器设置 aria-busy，指示器 role="status"。</span>
        </div>
      </Spin>
      <span class="spin-a11y__desc">提供默认插槽后进入蒙层模式，加载时覆盖 60% 白色蒙层。</span>
    </div>
  </div>
</template>

<style scoped>
.spin-a11y {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.spin-a11y__panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
}

.spin-a11y__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}

.spin-a11y__stage {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 96px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.spin-a11y__content {
  display: flex;
  min-height: 96px;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  padding: 12px;
  box-sizing: border-box;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.spin-a11y__content-title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}

.spin-a11y__content-text,
.spin-a11y__desc {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
