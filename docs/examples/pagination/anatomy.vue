<script setup lang="ts">
import { Pagination } from '@universe-ui/vue'
import { ref } from 'vue'

const page = ref(1)
const pageSize = ref(20)
</script>

<template>
  <div class="pagination-anatomy">
    <Pagination
      v-model:page="page"
      v-model:page-size="pageSize"
      :total="128"
      :page-sizes="[10, 20, 50, 100]"
      show-total
      show-sizes
      show-jumper
    />
    <p class="pagination-anatomy__hint">
      依次包含数据总量、上一页 / 下一页、页码区、每页条数与快速跳转；当前第 {{ page }} 页，每页 {{ pageSize }} 条。
    </p>
  </div>
</template>

<style scoped>
.pagination-anatomy {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pagination-anatomy__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
