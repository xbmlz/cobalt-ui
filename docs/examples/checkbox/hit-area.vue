<script setup lang="ts">
import { Checkbox } from '@universe-ui/vue'
import { ref } from 'vue'

const checked = ref(true)
</script>

<template>
  <div class="checkbox-hit-area-demo">
    <Checkbox v-model="checked">
      点击文字或复选框都可以切换
    </Checkbox>
    <p class="checkbox-hit-area-demo__hint">
      复选框与描述文本整体可点击，热区最小高度 22px。
    </p>
  </div>
</template>

<style scoped>
.checkbox-hit-area-demo {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.checkbox-hit-area-demo__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
  line-height: 20px;
}
</style>
