<script setup lang="ts">
import { Avatar, Button, Skeleton, Spin } from '@universe-ui/vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface FeedItem {
  id: number
  name: string
  text: string
}

const baseItems: FeedItem[] = [
  { id: 1, name: '林七七', text: '初始加载时整块内容先用骨架屏占位，不叠加多个 Spin。' },
  { id: 2, name: '周禾', text: '头像等重复出现的元素保持与真实内容一致的尺寸和形状。' },
  { id: 3, name: '陈屿', text: '加载完成后立即替换为真实内容。' },
]

const items = ref<FeedItem[]>([])
const initialLoading = ref(true)
const loadingMore = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

function reload() {
  clearTimeout(timer)
  initialLoading.value = true
  loadingMore.value = false
  items.value = []
  timer = setTimeout(() => {
    items.value = [...baseItems]
    initialLoading.value = false
  }, 900)
}

function loadMore() {
  if (loadingMore.value)
    return
  loadingMore.value = true
  clearTimeout(timer)
  timer = setTimeout(() => {
    const nextId = items.value.length + 1
    items.value = [
      ...items.value,
      { id: nextId, name: '新成员', text: '追加内容时只在列表底部显示一个 Spin。' },
    ]
    loadingMore.value = false
  }, 900)
}

onMounted(() => {
  timer = setTimeout(() => {
    items.value = [...baseItems]
    initialLoading.value = false
  }, 900)
})

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="skeleton-guidelines">
    <div class="skeleton-guidelines__head">
      <span class="skeleton-guidelines__title">成员动态</span>
      <div class="ud-demo-row">
        <Button
          size="sm"
          @click="reload"
        >
          重新加载（骨架屏）
        </Button>
        <Button
          size="sm"
          type="secondary"
          :disabled="initialLoading || loadingMore"
          @click="loadMore"
        >
          加载更多（Spin）
        </Button>
      </div>
    </div>
    <div class="skeleton-guidelines__list">
      <template v-if="initialLoading">
        <div
          v-for="index in 3"
          :key="index"
          class="skeleton-guidelines__row"
        >
          <Skeleton
            variant="circle"
            :width="32"
          />
          <div class="skeleton-guidelines__body">
            <Skeleton
              width="32%"
              :height="14"
            />
            <Skeleton :rows="2" />
          </div>
        </div>
      </template>
      <template v-else>
        <div
          v-for="item in items"
          :key="item.id"
          class="skeleton-guidelines__row"
        >
          <Avatar
            :name="item.name"
            :size="32"
          />
          <div class="skeleton-guidelines__body">
            <span class="skeleton-guidelines__name">{{ item.name }}</span>
            <span class="skeleton-guidelines__text">{{ item.text }}</span>
          </div>
        </div>
        <div
          v-if="loadingMore"
          class="skeleton-guidelines__more"
        >
          <Spin
            tip="正在加载更多…"
            direction="horizontal"
          />
        </div>
      </template>
    </div>
    <p class="skeleton-guidelines__hint">
      骨架屏仅用于初始空页面加载，替换空状态出现；列表底部追加内容属于使用中的加载，使用单个 Spin 提示。
    </p>
  </div>
</template>

<style scoped>
.skeleton-guidelines {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  padding: 16px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.skeleton-guidelines__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.skeleton-guidelines__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body);
}

.skeleton-guidelines__list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.skeleton-guidelines__row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.skeleton-guidelines__body {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
}

.skeleton-guidelines__name {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body-sm);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-body-sm);
}

.skeleton-guidelines__text {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.skeleton-guidelines__more {
  display: flex;
  justify-content: center;
  padding: 4px 0;
}

.skeleton-guidelines__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
