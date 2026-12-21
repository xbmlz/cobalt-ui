<script setup lang="ts">
import { Button, Empty } from '@universe-ui/vue'
</script>

<template>
  <div class="empty-feedback">
    <section class="empty-feedback__item">
      <span class="empty-feedback__tag">负反馈</span>
      <Empty
        title="加载失败"
        description="网络异常或服务暂时不可用，请稍后重试。"
      >
        <template #image>
          <svg
            class="empty-feedback__art empty-feedback__art--negative"
            viewBox="0 0 120 120"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="38"
              fill="currentColor"
              opacity="0.12"
            />
            <circle
              cx="60"
              cy="60"
              r="34"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
            />
            <path
              d="M60 42v24"
              fill="none"
              stroke="currentColor"
              stroke-width="4"
              stroke-linecap="round"
            />
            <circle
              cx="60"
              cy="78"
              r="2.5"
              fill="currentColor"
            />
          </svg>
        </template>
        <template #actions>
          <Button type="secondary">
            查看详情
          </Button>
          <Button type="primary">
            重新加载
          </Button>
        </template>
      </Empty>
    </section>

    <section class="empty-feedback__item">
      <span class="empty-feedback__tag">中性反馈</span>
      <Empty
        title="没有找到相关结果"
        description="试试调整筛选条件或清空关键词。"
      >
        <template #image>
          <svg
            class="empty-feedback__art empty-feedback__art--neutral"
            viewBox="0 0 120 120"
            aria-hidden="true"
          >
            <rect
              x="28"
              y="40"
              width="64"
              height="44"
              rx="6"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
            />
            <path
              d="M28 56h18l4 8h20l4-8h18"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
            />
            <circle
              cx="78"
              cy="78"
              r="10"
              class="empty-feedback__cutout"
              stroke="currentColor"
              stroke-width="3"
            />
            <path
              d="M85 85l10 10"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
            />
          </svg>
        </template>
        <template #actions>
          <Button type="secondary">
            清空筛选
          </Button>
          <Button type="primary">
            调整筛选
          </Button>
        </template>
      </Empty>
    </section>

    <section class="empty-feedback__item">
      <span class="empty-feedback__tag">正反馈</span>
      <Empty
        title="全部完成"
        description="当前任务已处理完毕，可以继续创建新任务或查看报告。"
      >
        <template #image>
          <svg
            class="empty-feedback__art empty-feedback__art--positive"
            viewBox="0 0 120 120"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="38"
              fill="currentColor"
              opacity="0.12"
            />
            <circle
              cx="60"
              cy="60"
              r="34"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
            />
            <path
              d="M44 61l11 11 22-24"
              fill="none"
              stroke="currentColor"
              stroke-width="4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M94 32v10M89 37h10M28 86v8M24 90h8"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
            />
          </svg>
        </template>
        <template #actions>
          <Button type="secondary">
            查看报告
          </Button>
          <Button type="primary">
            创建任务
          </Button>
        </template>
      </Empty>
    </section>
  </div>
</template>

<style scoped>
.empty-feedback {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  width: 100%;
}

.empty-feedback__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 20px 16px;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.empty-feedback__tag {
  align-self: flex-start;
  padding: 2px 8px;
  border-radius: var(--ud-radius-xs);
  background: var(--ud-color-bg-2);
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.empty-feedback__art {
  display: block;
  width: 100%;
  height: 100%;
}

.empty-feedback__cutout {
  fill: var(--ud-color-bg-surface);
}

.empty-feedback__art--negative {
  color: var(--ud-color-danger);
}

.empty-feedback__art--neutral {
  color: var(--ud-color-text-placeholder);
}

.empty-feedback__art--positive {
  color: var(--ud-color-success);
}
</style>
