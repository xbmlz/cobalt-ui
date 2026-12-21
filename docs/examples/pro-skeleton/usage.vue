<script setup lang="ts">
import { ProSkeleton } from '@universe-ui/pro'
import { Checkbox } from '@universe-ui/vue'
import { ref } from 'vue'

const active = ref(false)
const showHeader = ref(true)
const avatar = ref(true)
const bordered = ref(true)
</script>

<template>
  <div class="pro-skeleton-usage-demo">
    <div class="pro-skeleton-usage-demo__controls">
      <Checkbox v-model="active">
        波纹动画
      </Checkbox>
      <Checkbox v-model="showHeader">
        显示头部
      </Checkbox>
      <Checkbox v-model="avatar">
        列表头像
      </Checkbox>
      <Checkbox v-model="bordered">
        显示外框
      </Checkbox>
    </div>
    <div class="pro-skeleton-usage-demo__grid">
      <ProSkeleton
        type="list"
        :rows="3"
        :active="active"
        :show-header="showHeader"
        :avatar="avatar"
        :bordered="bordered"
      />
      <ProSkeleton
        type="descriptions"
        :rows="2"
        :columns="4"
        :active="active"
        :show-header="showHeader"
        :bordered="bordered"
      />
      <ProSkeleton
        type="result"
        :active="active"
        :show-header="showHeader"
        :bordered="bordered"
      />
    </div>
  </div>
</template>

<style scoped>
.pro-skeleton-usage-demo {
  display: grid;
  gap: 16px;
  padding: 20px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-1);
}

.pro-skeleton-usage-demo__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.pro-skeleton-usage-demo__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
  align-items: start;
}
</style>
