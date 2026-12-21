<script setup lang="ts">
import { Placeholder } from '@universe-ui/vue'
</script>

<template>
  <div class="placeholder-types">
    <div class="placeholder-types__card">
      <div class="placeholder-types__preview">
        <Placeholder :size="64" />
      </div>
      <div class="placeholder-types__copy">
        <span class="placeholder-types__title">默认图片占位符</span>
        <span class="placeholder-types__desc">用于偶现的无图片场景，例如列表封面尚未上传。</span>
      </div>
    </div>
    <div class="placeholder-types__card">
      <div class="placeholder-types__preview">
        <Placeholder
          type="failure"
          :size="64"
        />
      </div>
      <div class="placeholder-types__copy">
        <span class="placeholder-types__title">加载失败占位符</span>
        <span class="placeholder-types__desc">
          图形上叠加裂纹，用于预览图加载失败或上传文件失败。
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.placeholder-types {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
}

.placeholder-types__card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.placeholder-types__preview {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 96px;
  height: 96px;
  background: var(--ud-color-bg-2);
  border-radius: var(--ud-radius-m);
}

.placeholder-types__copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 4px;
}

.placeholder-types__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body);
}

.placeholder-types__desc {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
