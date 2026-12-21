<script setup lang="ts">
import { Avatar, Skeleton } from '@universe-ui/vue'

const imageSrc = '/avatar-sample.png'
</script>

<template>
  <div class="avatar-anatomy">
    <div class="avatar-anatomy__item">
      <span class="avatar-anatomy__caption">图像</span>
      <Avatar
        :src="imageSrc"
        name="张三"
        :size="40"
      />
    </div>
    <div class="avatar-anatomy__item">
      <span class="avatar-anatomy__caption">图标（默认图标）</span>
      <Avatar
        kind="person"
        :size="40"
      />
    </div>
    <div class="avatar-anatomy__item">
      <span class="avatar-anatomy__caption">容器背景（color 色板）</span>
      <div class="avatar-anatomy__row">
        <Avatar
          name="王芳"
          color="purple"
          :size="40"
        />
        <Avatar
          name="赵一"
          color="orange"
          :size="40"
        />
      </div>
    </div>
    <div class="avatar-anatomy__item">
      <span class="avatar-anatomy__caption">文字（群组自定义文字 / 用户默认取字）</span>
      <div class="avatar-anatomy__row">
        <Avatar
          kind="group"
          text="研发"
          color="turquoise"
          :size="40"
        />
        <Avatar
          name="林七七"
          :size="40"
        />
      </div>
    </div>
    <div class="avatar-anatomy__item">
      <span class="avatar-anatomy__caption">占位（加载中 N300 底 / 整页骨架屏）</span>
      <Skeleton
        variant="circle"
        :width="40"
        :height="40"
      />
    </div>
  </div>
  <p class="avatar-anatomy__hint">
    图像、图标、容器背景与文字按优先级展示：有 src 显示图片，失败或无图时回退到图标或取字。
  </p>
</template>

<style scoped>
.avatar-anatomy {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 20px;
  width: 100%;
}

.avatar-anatomy__item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.avatar-anatomy__row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.avatar-anatomy__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.avatar-anatomy__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
