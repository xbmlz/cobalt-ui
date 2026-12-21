<script setup lang="ts">
import type { MentionsOption, MentionsProps } from './types'
import { useEventListener } from '@vueuse/core'
import { computed, nextTick, onMounted, shallowRef, useId, useTemplateRef, watch } from 'vue'
import { useComponentSize, useLocale } from '../../config'

const props = withDefaults(defineProps<MentionsProps>(), {
  options: () => [],
  prefix: '@',
  split: ' ',
  filterOption: (() => (option: MentionsOption, query: string) => {
    const search = query.toLowerCase()
    return (option.label ?? option.value).toLowerCase().includes(search)
      || option.value.toLowerCase().includes(search)
  }) as unknown as NonNullable<MentionsProps['filterOption']>,
  notFoundContent: '',
  placeholder: '',
  disabled: false,
  readonly: false,
  rows: 3,
  size: 'md',
  label: '',
  message: '',
  error: false,
  required: false,
})

const emit = defineEmits<{
  change: [value: string]
  search: [query: string, prefix: string]
  select: [option: MentionsOption, prefix: string]
}>()
const model = defineModel<string>({ default: '' })
const locale = useLocale()
const resolvedSize = useComponentSize('Mentions', {
  local: () => props.size,
  fallback: 'md',
})
const rootRef = useTemplateRef<HTMLElement>('root')
const fieldRef = useTemplateRef<HTMLTextAreaElement>('field')
const windowTarget = shallowRef<Window | null>(null)
onMounted(() => {
  windowTarget.value = window
})

const listId = useId()
const open = shallowRef(false)
const activeIndex = shallowRef(-1)
const query = shallowRef('')
const activePrefix = shallowRef('')
const mentionStart = shallowRef(-1)
const mentionEnd = shallowRef(-1)

const prefixes = computed(() => {
  const list = Array.isArray(props.prefix)
    ? props.prefix
    : [props.prefix]
  return [
    ...new Set(list.filter(Boolean)),
  ].sort((a, b) => b.length - a.length)
})

const filteredOptions = computed(() => {
  if (!open.value)
    return []
  if (props.filterOption === false)
    return props.options
  return props.options.filter(option => props.filterOption(option, query.value))
})

function findMention(value: string, caret: number) {
  let best: { index: number, prefix: string } | null = null
  for (const prefix of prefixes.value) {
    const index = value.lastIndexOf(prefix, Math.max(0, caret - 1))
    if (index >= 0 && (!best || index > best.index))
      best = { index, prefix }
  }
  if (!best)
    return null
  const nextQuery = value.slice(best.index + best.prefix.length, caret)
  if (nextQuery.includes('\n') || (props.split && nextQuery.includes(props.split)))
    return null
  return { ...best, query: nextQuery }
}

function detect() {
  const field = fieldRef.value
  if (!field || props.disabled || props.readonly) {
    open.value = false
    return
  }
  const value = field.value
  const caret = field.selectionStart ?? value.length
  const mention = findMention(value, caret)
  if (!mention) {
    open.value = false
    query.value = ''
    activePrefix.value = ''
    mentionStart.value = -1
    mentionEnd.value = -1
    return
  }
  const wasOpen = open.value
  const previousQuery = query.value
  mentionStart.value = mention.index
  mentionEnd.value = caret
  activePrefix.value = mention.prefix
  query.value = mention.query
  open.value = true
  if (!wasOpen || previousQuery !== mention.query)
    emit('search', mention.query, mention.prefix)
}

function firstEnabledIndex() {
  return filteredOptions.value.findIndex(option => !option.disabled)
}

function moveActive(delta: number) {
  const options = filteredOptions.value
  if (!options.length)
    return
  let index = activeIndex.value < 0
    ? (delta > 0
        ? 0
        : options.length - 1)
    : (activeIndex.value + delta + options.length) % options.length
  for (let step = 0; step < options.length; step += 1) {
    if (!options[index]?.disabled) {
      activeIndex.value = index
      return
    }
    index = (index + delta + options.length) % options.length
  }
}

function choose(option: MentionsOption) {
  if (option.disabled)
    return
  const field = fieldRef.value
  if (!field)
    return
  const value = model.value
  const start = mentionStart.value >= 0
    ? mentionStart.value
    : (field.selectionStart ?? value.length)
  const end = mentionEnd.value >= 0
    ? mentionEnd.value
    : (field.selectionStart ?? value.length)
  const inserted = `${activePrefix.value}${option.value}${props.split}`
  const before = value.slice(0, start)
  const after = value.slice(end)
  const next = before + inserted + after
  model.value = next
  emit('change', next)
  emit('select', option, activePrefix.value)
  open.value = false
  query.value = ''
  mentionStart.value = -1
  mentionEnd.value = -1
  nextTick(() => {
    const position = before.length + inserted.length
    field.focus()
    field.setSelectionRange(position, position)
  })
}

function onInput(event: Event) {
  const field = event.currentTarget
  if (!(field instanceof HTMLTextAreaElement))
    return
  let next = field.value
  if (props.maxlength != null && next.length > props.maxlength) {
    next = next.slice(0, props.maxlength)
    field.value = next
  }
  model.value = next
  emit('change', next)
  detect()
}

function onKeydown(event: KeyboardEvent) {
  if (!open.value)
    return
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    if (filteredOptions.value.length) {
      moveActive(event.key === 'ArrowDown'
        ? 1
        : -1)
    }
    return
  }
  if ((event.key === 'Enter' || event.key === 'Tab') && activeIndex.value >= 0) {
    const option = filteredOptions.value[activeIndex.value]
    if (option && !option.disabled) {
      event.preventDefault()
      choose(option)
    }
    return
  }
  if (event.key === 'Escape') {
    event.preventDefault()
    open.value = false
  }
}

function onOutside(event: PointerEvent) {
  if (!open.value)
    return
  const target = event.target
  if (target instanceof Node && rootRef.value?.contains(target))
    return
  open.value = false
}

useEventListener(windowTarget, 'pointerdown', onOutside)

watch([open, filteredOptions], () => {
  if (open.value)
    activeIndex.value = firstEnabledIndex()
})
</script>

<template>
  <div
    ref="root"
    class="ud-mentions"
    :class="[
      `ud-mentions--${resolvedSize}`,
      {
        'ud-mentions--disabled': disabled,
        'ud-mentions--readonly': readonly,
        'ud-mentions--error': error,
        'ud-mentions--open': open,
      },
    ]"
  >
    <div
      v-if="label"
      class="ud-mentions__label"
    >
      <span
        v-if="required"
        class="ud-mentions__required"
        aria-hidden="true"
      >*</span>
      {{ label }}
    </div>
    <div class="ud-mentions__control">
      <textarea
        ref="field"
        class="ud-mentions__field"
        :value="model"
        :rows="rows"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :maxlength="maxlength"
        role="combobox"
        :aria-expanded="open"
        :aria-controls="listId"
        :aria-activedescendant="open && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined"
        :aria-invalid="error ? 'true' : undefined"
        @input="onInput"
        @keydown="onKeydown"
        @click="detect"
        @keyup="detect"
        @focus="detect"
      />
      <div
        v-if="open"
        :id="listId"
        class="ud-mentions__menu"
        role="listbox"
      >
        <template v-if="filteredOptions.length">
          <button
            v-for="(option, index) in filteredOptions"
            :id="`${listId}-${index}`"
            :key="option.value"
            type="button"
            class="ud-mentions__option"
            :class="{ 'is-active': index === activeIndex }"
            role="option"
            :aria-selected="index === activeIndex"
            :disabled="option.disabled"
            @pointerdown.prevent="choose(option)"
            @pointerenter="activeIndex = index"
          >
            <slot
              name="option"
              :option="option"
              :index="index"
            >
              {{ option.label ?? option.value }}
            </slot>
          </button>
        </template>
        <div
          v-else
          class="ud-mentions__empty"
        >
          {{ notFoundContent || locale.select.noResults }}
        </div>
      </div>
    </div>
    <p
      v-if="message"
      class="ud-mentions__message"
    >
      {{ message }}
    </p>
  </div>
</template>
