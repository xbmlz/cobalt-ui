<script setup lang="ts">
import { Button, Input, Switch } from '@universe-ui/vue'
import { ref } from 'vue'

const autoSave = ref(true)
const useCoupon = ref(false)
const coupon = ref('')

const draftNotify = ref(false)
const savedNotify = ref(false)

function save() {
  savedNotify.value = draftNotify.value
}
</script>

<template>
  <div class="switch-cases">
    <div class="switch-cases__panel">
      <span class="switch-cases__badge switch-cases__badge--correct">推荐做法</span>
      <div class="switch-cases__row">
        <div class="switch-cases__copy">
          <span class="switch-cases__title">自动保存</span>
          <span class="switch-cases__desc">
            {{ autoSave ? '已开启，切换后立即生效，不需要再搭配保存按钮。' : '已关闭，切换后立即生效，不需要再搭配保存按钮。' }}
          </span>
        </div>
        <Switch v-model="autoSave" />
      </div>
      <div class="switch-cases__field">
        <div class="switch-cases__row">
          <div class="switch-cases__copy">
            <span class="switch-cases__title">使用优惠码</span>
            <span class="switch-cases__desc">开关变化实时影响下方输入框的可用状态。</span>
          </div>
          <Switch v-model="useCoupon" />
        </div>
        <Input
          v-model="coupon"
          :disabled="!useCoupon"
          placeholder="开启后输入优惠码"
          style="width: 100%"
        />
      </div>
    </div>

    <div class="switch-cases__panel">
      <span class="switch-cases__badge switch-cases__badge--avoid">避免做法</span>
      <div class="switch-cases__row">
        <div class="switch-cases__copy">
          <span class="switch-cases__title">接收通知</span>
          <span class="switch-cases__desc">
            切换开关后并未生效，还需要点击「保存」，容易让用户误以为已经开启。
          </span>
        </div>
        <Switch v-model="draftNotify" />
      </div>
      <div class="switch-cases__row">
        <span class="switch-cases__state">
          当前生效：{{ savedNotify ? '开启' : '关闭' }}
        </span>
        <Button
          size="sm"
          @click="save"
        >
          保存
        </Button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.switch-cases {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}

.switch-cases__panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  box-sizing: border-box;
  padding: 16px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.switch-cases__badge {
  align-self: flex-start;
  padding: 2px 8px;
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
  border-radius: var(--ud-radius-xs);
}

.switch-cases__badge--correct {
  color: var(--ud-color-success);
  background: var(--ud-color-bg-2);
}

.switch-cases__badge--avoid {
  color: var(--ud-color-danger);
  background: var(--ud-color-bg-2);
}

.switch-cases__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.switch-cases__copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
}

.switch-cases__title {
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-body);
  line-height: var(--ud-line-body);
}

.switch-cases__desc {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}

.switch-cases__field {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.switch-cases__state {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
