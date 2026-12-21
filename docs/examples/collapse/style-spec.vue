<script setup lang="ts">
import { Collapse, CollapseItem } from '@universe-ui/vue'
import { ref } from 'vue'

const lineOpen = ref(['line-a'])
const caretOpen = ref(['caret-a'])
</script>

<template>
  <div class="collapse-style-spec">
    <section class="collapse-style-spec__item">
      <p class="collapse-style-spec__caption">
        线性箭头：16px 靠右；标题行约 48px，左右内边距 16px
      </p>
      <Collapse
        v-model="lineOpen"
        bordered
      >
        <CollapseItem
          name="line-a"
          title="已展开面板"
        >
          内容区左右内边距 16px，展开动效 0.2s。
        </CollapseItem>
        <CollapseItem
          name="line-b"
          title="折叠面板"
        >
          点击标题行切换展开状态，箭头随之旋转。
        </CollapseItem>
      </Collapse>
    </section>
    <section class="collapse-style-spec__item">
      <p class="collapse-style-spec__caption">
        面性箭头：10px 靠左，与标题间距 8px；内容左侧 34px 与标题对齐
      </p>
      <Collapse
        v-model="caretOpen"
        arrow="filled"
        bordered
      >
        <CollapseItem
          name="caret-a"
          title="已展开面板"
        >
          内容区左侧内边距为 34px（16 + 10 + 8），与标题左对齐而不是与箭头对齐。
        </CollapseItem>
        <CollapseItem
          name="caret-b"
          title="折叠面板"
        >
          展开与收起同样使用 0.2s 的过渡动效。
        </CollapseItem>
      </Collapse>
    </section>
  </div>
</template>

<style scoped>
.collapse-style-spec {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  width: 100%;
}

.collapse-style-spec__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.collapse-style-spec__caption {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
