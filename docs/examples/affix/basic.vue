<script setup lang="ts">
import { Affix, Button } from '@universe-ui/vue'
import { ref } from 'vue'

const scroller = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="affix-demo">
    <div
      ref="scroller"
      class="affix-demo__scroller"
    >
      <div class="affix-demo__spacer">
        向下滚动查看固钉效果
      </div>
      <Affix
        :target="() => scroller"
        :offset-top="16"
      >
        <Button type="primary">
          吸顶操作
        </Button>
      </Affix>
      <div class="affix-demo__spacer">
        继续滚动
      </div>
    </div>
  </div>
</template>

<style scoped>
.affix-demo {
  width: 100%;
}

.affix-demo__scroller {
  position: relative;
  height: 220px;
  overflow: auto;
  padding: 16px;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-2);
}

.affix-demo__spacer {
  display: flex;
  align-items: center;
  height: 180px;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
}
</style>
