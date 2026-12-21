<script setup lang="ts">
import { Collapse, CollapseItem } from '@universe-ui/vue'
import { ref } from 'vue'

const borderedOpen = ref(['a'])
const filledOpen = ref(['a'])
</script>

<template>
  <div class="collapse-anatomy">
    <div class="collapse-anatomy__item">
      <span class="collapse-anatomy__caption">
        标题信息 + 折叠状态（线性箭头）+ 展开面板 + 分割线（bordered）
      </span>
      <Collapse
        v-model="borderedOpen"
        bordered
      >
        <CollapseItem
          name="a"
          title="已展开面板"
        >
          展开面板承载详细内容；标题行底部的 1px 分割线由 bordered 控制。
        </CollapseItem>
        <CollapseItem
          name="b"
          title="已折叠面板"
        >
          点击标题或箭头展开。
        </CollapseItem>
      </Collapse>
    </div>
    <div class="collapse-anatomy__item">
      <span class="collapse-anatomy__caption">
        可选背景：filled 为标题行增加 N100 背景
      </span>
      <Collapse
        v-model="filledOpen"
        bordered
        filled
      >
        <CollapseItem
          name="a"
          title="带背景的标题"
        >
          标题行使用 N100 背景（--ud-color-bg-2），与页面形成层次。
        </CollapseItem>
        <CollapseItem
          name="b"
          title="折叠状态"
        >
          箭头方向表示展开 / 折叠。
        </CollapseItem>
      </Collapse>
    </div>
  </div>
  <p class="collapse-anatomy__hint">
    组成要素：1. 标题信息；2. 折叠状态（箭头表示展开 / 折叠）；3. 展开面板；4. 分割线（可选）；5. 背景（可选）。
  </p>
</template>

<style scoped>
.collapse-anatomy {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 560px;
}

.collapse-anatomy__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.collapse-anatomy__caption {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.collapse-anatomy__hint {
  margin: 16px 0 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
