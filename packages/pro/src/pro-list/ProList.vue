<script setup lang="ts">
import type { TableRow, TagColor } from '@universe-ui/vue'
import type {
  ProListField,
  ProListMetas,
  ProListPagination,
  ProListRequest,
  ProListRequestParams,
  ProListResponse,
  ProListTag,
} from './types'
import { Pagination, Spin, Tag } from '@universe-ui/vue'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useSlots, watch } from 'vue'

const props = withDefaults(defineProps<{
  data?: TableRow[]
  request?: ProListRequest
  params?: Record<string, unknown>
  metas?: ProListMetas
  itemKey?: string
  columns?: number
  bordered?: boolean
  hoverable?: boolean
  responsive?: boolean
  pagination?: boolean | ProListPagination
  initialPageSize?: number
  pageSizeOptions?: number[]
  title?: string
  description?: string
  emptyText?: string
  loading?: boolean
}>(), {
  itemKey: 'id',
  columns: 1,
  bordered: true,
  hoverable: false,
  responsive: true,
  pagination: true,
  initialPageSize: 10,
  pageSizeOptions: () => [10, 20, 50, 100],
  emptyText: '暂无数据',
  loading: false,
})

const emit = defineEmits<{
  load: [params: ProListRequestParams]
  success: [response: ProListResponse]
  error: [error: unknown]
}>()

const slots = useSlots()
const paginationConfig = computed(() => typeof props.pagination === 'object'
  ? props.pagination
  : {})
const paginationEnabled = computed(() => props.pagination !== false)
const pageSizeOptions = computed(() => paginationConfig.value.pageSizes ?? props.pageSizeOptions)
const showPaginationTotal = computed(() => paginationConfig.value.showTotal ?? true)
const initialSize = computed(() => paginationConfig.value.defaultPageSize ?? props.initialPageSize)

const page = ref(1)
const pageSize = ref(initialSize.value)
const remoteData = shallowRef<TableRow[]>([])
const remoteTotal = ref(0)
const requestLoading = ref(false)
const error = ref('')
let requestSequence = 0
let activeController: AbortController | undefined

const loading = computed(() => props.loading || requestLoading.value)
const localSource = computed(() => props.data ?? [])
const resolvedTotal = computed(() => props.request ? remoteTotal.value : localSource.value.length)
const pageData = computed(() => {
  if (props.request)
    return remoteData.value
  if (!paginationEnabled.value)
    return localSource.value
  const start = (page.value - 1) * pageSize.value
  return localSource.value.slice(start, start + pageSize.value)
})

function metaValue(source: ProListField | undefined, item: TableRow, index: number) {
  if (source == null || source === '')
    return undefined
  return typeof source === 'function'
    ? source(item, index)
    : item[source]
}

function textOf(source: ProListField | undefined, item: TableRow, index: number) {
  const value = metaValue(source, item, index)
  return value == null
    ? ''
    : String(value)
}

function hasMeta(source: ProListField | undefined, item: TableRow, index: number) {
  const value = metaValue(source, item, index)
  return value != null && value !== ''
}

function tagsOf(item: TableRow, index: number): ProListTag[] {
  const value = metaValue(props.metas?.tags, item, index)
  if (value == null || value === '')
    return []
  const list = Array.isArray(value)
    ? value
    : [value]
  return list.map((tag) => {
    if (typeof tag === 'string' || typeof tag === 'number') {
      return {
        label: String(tag),
      }
    }
    const object = tag as Partial<ProListTag>
    return {
      label: object.label == null
        ? ''
        : String(object.label),
      color: object.color as TagColor | undefined,
    }
  }).filter(tag => tag.label !== '')
}

function keyOf(item: TableRow, index: number) {
  const key = item[props.itemKey]
  return key == null
    ? index
    : String(key)
}

async function load() {
  if (!props.request) {
    requestLoading.value = false
    error.value = ''
    return
  }
  activeController?.abort()
  const controller = new AbortController()
  activeController = controller
  const sequence = ++requestSequence
  requestLoading.value = true
  error.value = ''
  emit('load', {
    ...(props.params ?? {}),
    current: page.value,
    pageSize: pageSize.value,
  })
  try {
    const response = await props.request({
      ...(props.params ?? {}),
      current: page.value,
      pageSize: pageSize.value,
      signal: controller.signal,
    })
    if (sequence !== requestSequence || controller.signal.aborted)
      return
    if (response.success === false)
      throw new Error(response.message || '数据加载失败')
    remoteData.value = response.data
    remoteTotal.value = response.total
    emit('success', response)
  }
  catch (cause) {
    if (sequence !== requestSequence || controller.signal.aborted)
      return
    remoteData.value = []
    remoteTotal.value = 0
    error.value = cause instanceof Error
      ? cause.message
      : String(cause)
    emit('error', cause)
  }
  finally {
    if (sequence === requestSequence)
      requestLoading.value = false
  }
}

function onPage(next: number) {
  if (next === page.value)
    return
  page.value = next
  if (props.request)
    load()
}

function onPageSize(next: number) {
  pageSize.value = next
  page.value = 1
  if (props.request)
    load()
}

function resizePageSize(value: unknown) {
  const next = Number(value)
  if (Number.isFinite(next) && next > 0)
    onPageSize(next)
}

watch(() => props.params, () => {
  page.value = 1
  if (props.request)
    load()
}, { deep: true })

watch(() => props.request, (next, previous) => {
  if (next && next !== previous) {
    page.value = 1
    load()
  }
})

onMounted(() => {
  if (props.request)
    load()
})

onBeforeUnmount(() => {
  activeController?.abort()
  requestSequence++
})

defineExpose({
  error,
  load,
  loading,
  page,
  pageSize,
  refresh: load,
})
</script>

<template>
  <section
    class="ud-pro-list"
    :class="{
      'ud-pro-list--responsive': responsive,
    }"
  >
    <header
      v-if="title || description || slots.toolbar"
      class="ud-pro-list__header"
    >
      <div class="ud-pro-list__heading">
        <h2
          v-if="title"
          class="ud-pro-list__title"
        >
          {{ title }}
        </h2>
        <p
          v-if="description"
          class="ud-pro-list__description"
        >
          {{ description }}
        </p>
      </div>
      <div
        v-if="slots.toolbar"
        class="ud-pro-list__toolbar"
      >
        <slot name="toolbar" />
      </div>
    </header>

    <Spin
      class="ud-pro-list__spin"
      :spinning="loading"
    >
      <p
        v-if="error"
        class="ud-pro-list__error"
        role="alert"
      >
        {{ error }}
      </p>
      <div
        v-else-if="!pageData.length"
        class="ud-pro-list__empty"
      >
        <slot name="empty">
          {{ emptyText }}
        </slot>
      </div>
      <ul
        v-else
        class="ud-pro-list__items"
        :style="{ '--ud-pro-list-columns': String(Math.max(1, columns)) }"
      >
        <li
          v-for="(item, index) in pageData"
          :key="keyOf(item, index)"
          class="ud-pro-list__item"
          :class="{
            'ud-pro-list__item--bordered': bordered,
            'ud-pro-list__item--hoverable': hoverable,
          }"
        >
          <slot
            name="item"
            :item="item"
            :index="index"
          >
            <div class="ud-pro-list__content">
              <div
                v-if="slots.avatar || hasMeta(metas?.avatar, item, index)"
                class="ud-pro-list__avatar"
              >
                <slot
                  name="avatar"
                  :item="item"
                  :index="index"
                >
                  <img
                    :src="textOf(metas?.avatar, item, index)"
                    alt=""
                  >
                </slot>
              </div>
              <div class="ud-pro-list__main">
                <div class="ud-pro-list__row">
                  <div
                    v-if="slots.title || slots.subtitle || hasMeta(metas?.title, item, index) || hasMeta(metas?.subtitle, item, index)"
                    class="ud-pro-list__titles"
                  >
                    <div
                      v-if="slots.title || hasMeta(metas?.title, item, index)"
                      class="ud-pro-list__title-text"
                    >
                      <slot
                        name="title"
                        :item="item"
                        :index="index"
                      >
                        {{ textOf(metas?.title, item, index) }}
                      </slot>
                    </div>
                    <div
                      v-if="slots.subtitle || hasMeta(metas?.subtitle, item, index)"
                      class="ud-pro-list__subtitle"
                    >
                      <slot
                        name="subtitle"
                        :item="item"
                        :index="index"
                      >
                        {{ textOf(metas?.subtitle, item, index) }}
                      </slot>
                    </div>
                  </div>
                  <div
                    v-if="slots.extra || hasMeta(metas?.extra, item, index)"
                    class="ud-pro-list__extra"
                  >
                    <slot
                      name="extra"
                      :item="item"
                      :index="index"
                    >
                      {{ textOf(metas?.extra, item, index) }}
                    </slot>
                  </div>
                </div>
                <p
                  v-if="slots.description || hasMeta(metas?.description, item, index)"
                  class="ud-pro-list__description-text"
                >
                  <slot
                    name="description"
                    :item="item"
                    :index="index"
                  >
                    {{ textOf(metas?.description, item, index) }}
                  </slot>
                </p>
                <div
                  v-if="slots.tags || tagsOf(item, index).length"
                  class="ud-pro-list__tags"
                >
                  <slot
                    name="tags"
                    :item="item"
                    :index="index"
                  >
                    <Tag
                      v-for="tag in tagsOf(item, index)"
                      :key="tag.label"
                      size="sm"
                      :color="tag.color"
                    >
                      {{ tag.label }}
                    </Tag>
                  </slot>
                </div>
                <slot
                  name="content"
                  :item="item"
                  :index="index"
                />
              </div>
              <div
                v-if="slots.actions"
                class="ud-pro-list__actions"
              >
                <slot
                  name="actions"
                  :item="item"
                  :index="index"
                />
              </div>
            </div>
          </slot>
        </li>
      </ul>
    </Spin>

    <Pagination
      v-if="paginationEnabled && resolvedTotal > 0"
      :page="page"
      :page-size="pageSize"
      :total="resolvedTotal"
      :page-sizes="pageSizeOptions"
      :show-total="showPaginationTotal"
      class="ud-pro-list__pagination"
      @update:page="onPage"
      @update:page-size="resizePageSize"
    />
  </section>
</template>
