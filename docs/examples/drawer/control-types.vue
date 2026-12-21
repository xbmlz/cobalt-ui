<script setup lang="ts">
import { Button, Drawer } from '@universe-ui/vue'
import { ref } from 'vue'

const modalOpen = ref(false)
const regularOpen = ref(false)
const pushOpen = ref(true)
</script>

<template>
  <div class="drawer-control-types">
    <div class="ud-demo-row">
      <Button @click="modalOpen = true">
        模态抽屉
      </Button>
      <Button @click="regularOpen = true">
        非模态抽屉
      </Button>
      <Button @click="pushOpen = !pushOpen">
        {{ pushOpen ? '收起挤压型' : '展开挤压型' }}
      </Button>
    </div>

    <div class="drawer-control-types__stage">
      <div class="drawer-control-types__content">
        <p class="drawer-control-types__title">
          正文内容
        </p>
        <p class="drawer-control-types__text">
          挤压型抽屉与正文同层级，展开时挤压正文宽度，通常无投影；非模态抽屉允许点击遮罩、关闭按钮或操作按钮关闭。
        </p>
      </div>
      <Drawer
        v-model:open="pushOpen"
        mode="push"
        title="挤压型抽屉"
        description="不锁定页面滚动，也不阻断正文操作"
      >
        <p class="drawer-control-types__text">
          挤压型适合评论、详情等左右联动场景，建议使用小尺寸。
        </p>
      </Drawer>
    </div>

    <Drawer
      v-model:open="modalOpen"
      modal
      title="模态抽屉"
      description="点击遮罩或按 ESC 不会关闭，需通过关闭按钮或操作按钮结束。"
      cancel-text="取消"
      ok-text="提交"
    >
      <p class="drawer-control-types__text">
        包含表单或必选操作时使用模态抽屉，避免误触遮罩丢失输入。
      </p>
    </Drawer>

    <Drawer
      v-model:open="regularOpen"
      title="非模态抽屉"
      description="用于无强制操作、只展示信息的场景。"
      cancel-text="关闭"
      ok-text="知道了"
    >
      <p class="drawer-control-types__text">
        点击遮罩、关闭按钮或操作按钮均可关闭。
      </p>
    </Drawer>
  </div>
</template>

<style scoped>
.drawer-control-types {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.drawer-control-types__stage {
  display: flex;
  overflow: hidden;
  height: 280px;
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-surface);
}

.drawer-control-types__content {
  flex: 1 1 auto;
  min-width: 0;
  padding: 24px;
}

.drawer-control-types__title {
  margin: 0 0 8px;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-h4);
  font-weight: var(--ud-font-weight-medium);
  line-height: var(--ud-line-h4);
}

.drawer-control-types__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body);
  line-height: var(--ud-line-body);
}
</style>
