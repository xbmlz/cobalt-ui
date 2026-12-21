<script setup lang="ts">
import { Checkbox, CheckboxGroup } from '@universe-ui/vue'
import { ref } from 'vue'

const vertical = ref<(number | string)[]>(['design'])
const horizontal = ref<(number | string)[]>(['design', 'develop'])
</script>

<template>
  <div class="checkbox-sizes-demo">
    <div class="checkbox-sizes-demo__group">
      <span class="checkbox-sizes-demo__caption">竖排：选项间距 8px</span>
      <CheckboxGroup v-model="vertical">
        <Checkbox value="design">
          设计
        </Checkbox>
        <Checkbox value="develop">
          研发
        </Checkbox>
        <Checkbox value="pm">
          产品
        </Checkbox>
      </CheckboxGroup>
    </div>
    <div class="checkbox-sizes-demo__group">
      <span class="checkbox-sizes-demo__caption">横排：选项间距 24px</span>
      <CheckboxGroup
        v-model="horizontal"
        direction="horizontal"
      >
        <Checkbox value="design">
          设计
        </Checkbox>
        <Checkbox value="develop">
          研发
        </Checkbox>
        <Checkbox value="pm">
          产品
        </Checkbox>
      </CheckboxGroup>
    </div>
    <p class="checkbox-sizes-demo__hint">
      复选框固定为 16×16px，描述文字为 14px，复选框与文字间距 8px。
    </p>
  </div>
</template>

<style scoped>
.checkbox-sizes-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.checkbox-sizes-demo__group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.checkbox-sizes-demo__caption {
  color: var(--ud-color-text-secondary);
  font-size: 13px;
  line-height: 20px;
}

.checkbox-sizes-demo__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: 13px;
  line-height: 20px;
}
</style>
