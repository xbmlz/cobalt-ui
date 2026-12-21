<script setup lang="ts">
import type { AffixProps } from './types'
import { nextTick, onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'

const props = withDefaults(defineProps<AffixProps>(), {
  zIndex: 100,
})

const emit = defineEmits<{ change: [affixed: boolean] }>()
const affixed = shallowRef(false)
const rootRef = useTemplateRef<HTMLElement>('root')
const contentRef = useTemplateRef<HTMLElement>('content')
const rootStyle = shallowRef<Record<string, string>>({})
const contentStyle = shallowRef<Record<string, string>>({})
let currentTarget: HTMLElement | Window | null = null

function resolveTarget() {
  return props.target?.() ?? window
}

function targetRect() {
  if (currentTarget instanceof HTMLElement)
    return currentTarget.getBoundingClientRect()
  return {
    top: 0,
    bottom: window.innerHeight,
    left: 0,
    right: window.innerWidth,
  }
}

function updatePosition() {
  const root = rootRef.value
  if (!root || typeof window === 'undefined')
    return
  const rect = root.getBoundingClientRect()
  const containerRect = targetRect()
  const topOffset = props.offsetTop ?? (props.offsetBottom == null
    ? 0
    : undefined)
  let nextAffixed = false
  let nextContentStyle: Record<string, string> = {}
  let nextRootStyle: Record<string, string> = {}

  if (topOffset != null && rect.top <= containerRect.top + topOffset) {
    nextAffixed = true
    nextContentStyle = {
      position: 'fixed',
      top: `${containerRect.top + topOffset}px`,
      left: `${rect.left}px`,
      width: `${rect.width}px`,
      zIndex: String(props.zIndex),
    }
    nextRootStyle = { height: `${rect.height}px` }
  }
  else if (props.offsetBottom != null && rect.bottom >= containerRect.bottom - props.offsetBottom) {
    nextAffixed = true
    nextContentStyle = {
      position: 'fixed',
      bottom: `${window.innerHeight - containerRect.bottom + props.offsetBottom}px`,
      left: `${rect.left}px`,
      width: `${rect.width}px`,
      zIndex: String(props.zIndex),
    }
    nextRootStyle = { height: `${rect.height}px` }
  }

  if (affixed.value !== nextAffixed) {
    affixed.value = nextAffixed
    emit('change', nextAffixed)
  }
  contentStyle.value = nextContentStyle
  rootStyle.value = nextRootStyle
}

function detach() {
  if (typeof window === 'undefined')
    return
  window.removeEventListener('scroll', updatePosition, true)
  window.removeEventListener('resize', updatePosition)
  if (currentTarget instanceof HTMLElement)
    currentTarget.removeEventListener('scroll', updatePosition)
  currentTarget = null
}

function attach() {
  if (typeof window === 'undefined')
    return
  detach()
  currentTarget = resolveTarget()
  window.addEventListener('scroll', updatePosition, true)
  window.addEventListener('resize', updatePosition)
  if (currentTarget instanceof HTMLElement)
    currentTarget.addEventListener('scroll', updatePosition, { passive: true })
  updatePosition()
}

onMounted(() => {
  attach()
  updatePosition()
})

onBeforeUnmount(detach)

watch(
  () => [
    props.offsetTop,
    props.offsetBottom,
    props.target,
    props.zIndex,
  ],
  async () => {
    await nextTick()
    attach()
    updatePosition()
  },
)

defineExpose({
  affixed,
  updatePosition,
})
</script>

<template>
  <div
    ref="root"
    class="ud-affix"
    :style="rootStyle"
  >
    <div
      ref="content"
      class="ud-affix__content"
      :class="{ 'is-affixed': affixed }"
      :style="contentStyle"
    >
      <slot />
    </div>
  </div>
</template>
