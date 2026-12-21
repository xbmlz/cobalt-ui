<script setup lang="ts">
import { Button, Card } from '@universe-ui/vue'
import { ref } from 'vue'

const plans = [
  { id: 'basic', title: '基础版', description: '适合个人与小团队，包含基础组件与主题能力。' },
  { id: 'pro', title: '专业版', description: '增加高级组件、协作与设计规范检查。' },
]

const selected = ref('basic')
const detail = ref('—')

function choose(id: string) {
  selected.value = id
}

function viewDetail(title: string) {
  detail.value = `打开「${title}」详情`
}
</script>

<template>
  <div class="card-a11y">
    <div class="card-a11y__grid">
      <Card
        v-for="plan in plans"
        :key="plan.id"
        :title="plan.title"
        :subtitle="selected === plan.id ? '已选中' : '未选中'"
        clickable
        hoverable
        :selected="selected === plan.id"
        @click="choose(plan.id)"
      >
        <p class="card-a11y__text">
          {{ plan.description }}
        </p>
        <template #actions>
          <Button
            size="sm"
            @click.stop="viewDetail(plan.title)"
          >
            查看详情
          </Button>
        </template>
      </Card>
    </div>
    <p class="card-a11y__status">
      当前选中：{{ selected === 'basic' ? '基础版' : '专业版' }}；{{ detail }}
    </p>
    <p class="card-a11y__hint">
      clickable 时卡片带 role="button" 与 tabindex="0"，Tab 聚焦后按 Enter 或 Space 触发 click；选中态通过 aria-pressed 暴露。
      卡片整体可点击时，内部按钮需阻止事件冒泡，避免同时触发卡片点击。
    </p>
  </div>
</template>

<style scoped>
.card-a11y {
  width: 100%;
}

.card-a11y__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  max-width: 640px;
}

.card-a11y__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body);
  line-height: var(--ud-line-body);
}

.card-a11y__status {
  margin: 16px 0 0;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.card-a11y__hint {
  margin: 8px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
