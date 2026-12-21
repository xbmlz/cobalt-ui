<script setup lang="ts">
import { ProCard } from '@universe-ui/pro'
import { Avatar, Tag } from '@universe-ui/vue'
import { ref } from 'vue'

const collapsed = ref(false)
const lastEvent = ref('尚未折叠')

function onCollapse(value: boolean) {
  lastEvent.value = value ? 'collapse：已收起' : 'collapse：已展开'
}
</script>

<template>
  <div class="pro-card-header-demo">
    <ProCard
      v-model:collapsed="collapsed"
      title="设计系统更新"
      subtitle="版本 2.6"
      avatar="/photos/photo-1.svg"
      collapsible
      @collapse="onCollapse"
    >
      <template #extra>
        <Tag
          size="sm"
          color="green"
        >
          进行中
        </Tag>
      </template>
      <p class="pro-card-header-demo__text">
        头部由标题、副标题、头像、右侧操作区和折叠按钮组成。{{ lastEvent }}
      </p>
      <template #footer>
        点击右上角按钮收起或展开卡片主体
      </template>
    </ProCard>

    <ProCard subtitle="自定义头部插槽">
      <template #avatar>
        <Avatar
          name="林安"
          size="32"
        />
      </template>
      <template #title>
        林安的待办
      </template>
      <template #subtitle>
        今天有 3 项任务待处理
      </template>
      <template #extra>
        <Tag
          size="sm"
          color="blue"
        >
          个人
        </Tag>
      </template>
      <p class="pro-card-header-demo__text">
        title、subtitle、avatar 均可通过同名插槽自定义，extra 插槽显示在头部右侧。
      </p>
    </ProCard>
  </div>
</template>

<style scoped>
.pro-card-header-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  align-items: start;
}

.pro-card-header-demo__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: 14px;
  line-height: 22px;
}
</style>
