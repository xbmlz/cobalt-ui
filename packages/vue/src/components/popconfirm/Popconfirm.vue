<script setup lang="ts">
import type { PopconfirmProps } from './types'
import { Attention } from '@icon-park/vue-next'
import { computed } from 'vue'
import { useLocale } from '../../config'
import ParkIcon from '../../internal/park-icon.vue'
import Button from '../button/Button.vue'
import Popover from '../popover/Popover.vue'

const props = withDefaults(defineProps<PopconfirmProps>(), {
  title: '',
  description: '',
  okType: 'primary',
  cancelType: 'secondary',
  showCancel: true,
  disabled: false,
  placement: 'top',
  trigger: 'click',
})

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()
const open = defineModel<boolean>('open', { default: false })
const locale = useLocale()
const resolvedOkText = computed(() => props.okText ?? locale.value.common.ok)
const resolvedCancelText = computed(() => props.cancelText ?? locale.value.common.cancel)
const resolvedIcon = computed(() => props.icon ?? Attention)

function handleConfirm() {
  open.value = false
  emit('confirm')
}

function handleCancel() {
  open.value = false
  emit('cancel')
}
</script>

<template>
  <Popover
    v-model:open="open"
    :trigger="trigger"
    :placement="placement"
    :disabled="disabled"
    :width="width"
  >
    <template #content>
      <div class="ud-popconfirm__body">
        <span
          class="ud-popconfirm__icon"
          aria-hidden="true"
        >
          <slot name="icon">
            <ParkIcon
              :icon="resolvedIcon"
              theme="filled"
            />
          </slot>
        </span>
        <div class="ud-popconfirm__copy">
          <div
            v-if="title || $slots.title"
            class="ud-popconfirm__title"
          >
            <slot name="title">
              {{ title }}
            </slot>
          </div>
          <div
            v-if="description || $slots.description"
            class="ud-popconfirm__description"
          >
            <slot name="description">
              {{ description }}
            </slot>
          </div>
        </div>
      </div>
    </template>
    <template #footer>
      <Button
        v-if="showCancel"
        size="sm"
        :type="cancelType"
        @click="handleCancel"
      >
        {{ resolvedCancelText }}
      </Button>
      <Button
        size="sm"
        :type="okType"
        @click="handleConfirm"
      >
        {{ resolvedOkText }}
      </Button>
    </template>
    <slot />
  </Popover>
</template>
