<script setup lang="ts">
import type { SelectOption, TableColumn, TableRow, TableSize } from '@universe-ui/vue'
import type {
  ProTableColumn,
  ProTableOptions,
  ProTablePagination,
  ProTableRequest,
  ProTableRequestParams,
  ProTableResponse,
  ProTableSearchConfig,
  ProTableSearchField,
} from './types'
import { Button, Checkbox, Input, Pagination, Popover, Select, Spin, Table, Tag } from '@universe-ui/vue'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useSlots, useTemplateRef, watch } from 'vue'

const props = withDefaults(defineProps<{
  columns: ProTableColumn[]
  data?: TableRow[]
  request?: ProTableRequest
  rowKey?: string
  params?: Record<string, unknown>
  searchFields?: ProTableSearchField[]
  pagination?: boolean | ProTablePagination
  toolbar?: boolean
  options?: ProTableOptions
  initialPageSize?: number
  pageSizeOptions?: number[]
  title?: string
  description?: string
  size?: TableSize
  bordered?: boolean
  striped?: boolean
  height?: number | string
  emptyText?: string
  showIndex?: boolean
  selectable?: boolean
}>(), {
  rowKey: 'id',
  pagination: true,
  toolbar: true,
  options: () => ({
    reload: true,
    density: true,
    setting: true,
    fullscreen: true,
  }),
  initialPageSize: 10,
  pageSizeOptions: () => [10, 20, 50, 100],
  size: 'default',
  bordered: true,
  striped: false,
  emptyText: '暂无数据',
  showIndex: false,
  selectable: false,
})

const emit = defineEmits<{
  load: [params: ProTableRequestParams]
  success: [response: ProTableResponse]
  error: [error: unknown]
}>()

const selected = defineModel<string[]>('selected', {
  default: () => [],
})
const slots = useSlots()

const resolvedOptions = computed<Required<ProTableOptions>>(() => ({
  reload: true,
  density: true,
  setting: true,
  fullscreen: true,
  ...props.options,
}))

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
const loading = ref(false)
const error = ref('')
const sorter = shallowRef<{ field: string, order: 'asc' | 'desc' } | null>(null)
let requestSequence = 0

const size = ref<TableSize>(props.size)
const densityOptions: SelectOption[] = [
  { value: 'compact', label: '紧凑' },
  { value: 'default', label: '默认' },
  { value: 'loose', label: '宽松' },
]
const fullscreen = ref(false)
const settingsOpen = ref(false)
const root = useTemplateRef<HTMLElement>('root')

function flattenColumns(list: TableColumn[]): ProTableColumn[] {
  return list.flatMap(column => (column.children?.length
    ? flattenColumns(column.children)
    : [column as ProTableColumn]))
}

function searchConfig(column: ProTableColumn): ProTableSearchConfig {
  return typeof column.searchable === 'object'
    ? column.searchable
    : {}
}

const resolvedSearchFields = computed<ProTableSearchField[]>(() => {
  if (props.searchFields?.length)
    return props.searchFields
  return flattenColumns(props.columns)
    .filter(column => column.searchable && !column.hideInSearch)
    .map((column) => {
      const config = searchConfig(column)
      return {
        name: column.key,
        label: column.label,
        type: config.type ?? 'input',
        options: config.options,
        placeholder: config.placeholder,
      }
    })
})

function initialSearch(fields: ProTableSearchField[]) {
  return fields.reduce<Record<string, string>>((values, field) => {
    values[field.name] = field.defaultValue ?? ''
    return values
  }, {})
}

const search = ref<Record<string, string>>({})
const appliedSearch = ref<Record<string, string>>({})
watch(resolvedSearchFields, (fields) => {
  const initial = initialSearch(fields)
  search.value = initial
  appliedSearch.value = { ...initial }
}, { immediate: true })

const activeFilters = computed(() => Object.entries(appliedSearch.value).reduce<Record<string, string>>((filters, [key, value]) => {
  if (value !== '')
    filters[key] = value
  return filters
}, {}))

const requestParams = computed<ProTableRequestParams>(() => ({
  ...(props.params ?? {}),
  ...activeFilters.value,
  current: page.value,
  pageSize: pageSize.value,
  ...(sorter.value
    ? { sorter: sorter.value }
    : {}),
}))

const visibility = ref<Record<string, boolean>>({})

watch(() => props.columns, (columns) => {
  const next = { ...visibility.value }
  for (const column of flattenColumns(columns)) {
    if (!(column.key in next))
      next[column.key] = !column.hideInTable
  }
  visibility.value = next
}, { immediate: true, deep: true })

const settingsColumns = computed(() => flattenColumns(props.columns))
const hiddenColumns = computed(() => settingsColumns.value.filter(column => visibility.value[column.key] === false).length)

function visibleColumns(list: ProTableColumn[]): ProTableColumn[] {
  return list.flatMap((column) => {
    if (visibility.value[column.key] === false)
      return []
    if (column.children?.length) {
      const children = visibleColumns(column.children)
      return children.length
        ? [
            { ...column, children },
          ]
        : []
    }
    return [column]
  })
}

const indexColumn: ProTableColumn = {
  key: '__index',
  label: '序号',
  width: 56,
  align: 'center',
}

const tableColumns = computed(() => {
  const columns = visibleColumns(props.columns)
  return props.showIndex
    ? [indexColumn, ...columns]
    : columns
})

const localSource = computed(() => props.data ?? [])
const localFiltered = computed(() => {
  const filters = Object.entries(activeFilters.value)
  if (!filters.length)
    return localSource.value
  return localSource.value.filter(row => filters.every(([key, value]) => String(row[key] ?? '').toLowerCase().includes(value.toLowerCase())))
})

const localTotal = computed(() => localFiltered.value.length)
const resolvedTotal = computed(() => props.request ? remoteTotal.value : localTotal.value)

const localPage = computed(() => {
  const rows = [...localFiltered.value]
  if (sorter.value) {
    const direction = sorter.value.order === 'asc'
      ? 1
      : -1
    rows.sort((a, b) => {
      const left = a[sorter.value!.field]
      const right = b[sorter.value!.field]
      if (left == null || right == null) {
        return left == null && right == null
          ? 0
          : left == null
            ? 1
            : -1
      }
      if (typeof left === 'number' && typeof right === 'number')
        return (left - right) * direction
      return String(left).localeCompare(String(right), 'zh-CN', { numeric: true }) * direction
    })
  }
  if (!paginationEnabled.value)
    return rows
  const start = (page.value - 1) * pageSize.value
  return rows.slice(start, start + pageSize.value)
})

const pageData = computed(() => (props.request ? remoteData.value : localPage.value))

const rowOffset = computed(() => (paginationEnabled.value
  ? (page.value - 1) * pageSize.value
  : 0))

async function load() {
  if (!props.request) {
    loading.value = false
    error.value = ''
    return
  }
  const sequence = ++requestSequence
  loading.value = true
  error.value = ''
  emit('load', { ...requestParams.value })
  try {
    const response = await props.request({ ...requestParams.value })
    if (sequence !== requestSequence)
      return
    if (response.success === false)
      throw new Error(response.message || '数据加载失败')
    remoteData.value = response.data
    remoteTotal.value = response.total
    emit('success', response)
  }
  catch (cause) {
    if (sequence !== requestSequence)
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
      loading.value = false
  }
}

function setSearchValue(name: string, value: string) {
  search.value = {
    ...search.value,
    [name]: value,
  }
}

function submitSearch() {
  appliedSearch.value = { ...search.value }
  page.value = 1
  if (props.request)
    load()
}

function resetSearch() {
  const initial = initialSearch(resolvedSearchFields.value)
  search.value = initial
  appliedSearch.value = { ...initial }
  page.value = 1
  if (props.request)
    load()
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

function onSortChange(key: string | null, direction: 'asc' | 'desc' | null) {
  sorter.value = key && direction
    ? { field: key, order: direction }
    : null
  page.value = 1
  if (props.request)
    load()
}

function setColumnVisible(key: string, value: boolean) {
  visibility.value = {
    ...visibility.value,
    [key]: value,
  }
}

function resetColumns() {
  visibility.value = Object.fromEntries(settingsColumns.value.map(column => [column.key, !column.hideInTable]))
}

function isTag(column?: TableColumn) {
  return (column as ProTableColumn | undefined)?.valueType === 'tag'
}

function tagColorOf(column: TableColumn | undefined, value: unknown, row: TableRow, index: number) {
  const color = (column as ProTableColumn | undefined)?.tagColor
  return typeof color === 'function'
    ? color(value, row, index)
    : color
}

function formatCell(column: TableColumn | undefined, value: unknown, row: TableRow, index: number) {
  const meta = column as ProTableColumn | undefined
  if (meta?.formatter)
    return meta.formatter(value, row, index)
  if (meta?.valueType === 'money' && value != null && Number.isFinite(Number(value)))
    return new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' }).format(Number(value))
  if (meta?.valueType === 'date' && value)
    return new Intl.DateTimeFormat('zh-CN').format(new Date(String(value)))
  if (meta?.valueType === 'boolean')
    return value ? '是' : '否'
  return value == null
    ? ''
    : String(value)
}

function rowNumber(index: number) {
  return rowOffset.value + index + 1
}

function toggleFullscreen() {
  fullscreen.value = !fullscreen.value
}

function closeFullscreen(event: KeyboardEvent) {
  if (event.key === 'Escape')
    fullscreen.value = false
}

function resizePageSize(value: unknown) {
  const next = Number(value)
  if (Number.isFinite(next) && next > 0)
    onPageSize(next)
}

function resizeDensity(value: unknown) {
  if (value === 'compact' || value === 'default' || value === 'loose')
    size.value = value
}

watch(() => props.size, (next) => {
  size.value = next
})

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
  document.addEventListener('keydown', closeFullscreen)
  if (props.request)
    load()
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', closeFullscreen)
  requestSequence++
})

defineExpose({
  error,
  load,
  loading,
  page,
  pageSize,
  refresh: load,
  resetSearch,
  search,
  submitSearch,
})
</script>

<template>
  <section
    ref="root"
    class="ud-pro-table"
    :class="{ 'ud-pro-table--fullscreen': fullscreen }"
  >
    <form
      v-if="resolvedSearchFields.length"
      class="ud-pro-table__search"
      @submit.prevent="submitSearch"
    >
      <label
        v-for="field in resolvedSearchFields"
        :key="field.name"
        class="ud-pro-table__field"
      >
        <span class="ud-pro-table__label">{{ field.label }}</span>
        <Select
          v-if="field.type === 'select'"
          :model-value="search[field.name] || null"
          :options="field.options ?? []"
          :placeholder="field.placeholder ?? `请选择${field.label}`"
          @update:model-value="value => setSearchValue(field.name, typeof value === 'string' ? value : '')"
        />
        <Input
          v-else
          :model-value="search[field.name]"
          :placeholder="field.placeholder ?? `请输入${field.label}`"
          @update:model-value="value => setSearchValue(field.name, value)"
        />
      </label>
      <div class="ud-pro-table__search-actions">
        <Button
          type="secondary"
          @click="resetSearch"
        >
          重置
        </Button>
        <Button
          type="primary"
          html-type="submit"
        >
          查询
        </Button>
      </div>
    </form>

    <header
      v-if="toolbar"
      class="ud-pro-table__toolbar"
    >
      <div class="ud-pro-table__title-group">
        <h2
          v-if="title"
          class="ud-pro-table__title"
        >
          {{ title }}
        </h2>
        <p
          v-if="description"
          class="ud-pro-table__description"
        >
          {{ description }}
        </p>
        <slot name="toolbar" />
      </div>
      <div class="ud-pro-table__actions">
        <Button
          v-if="resolvedOptions.reload"
          type="text"
          size="sm"
          @click="load"
        >
          刷新
        </Button>
        <Select
          v-if="resolvedOptions.density"
          :model-value="size"
          :options="densityOptions"
          size="sm"
          class="ud-pro-table__density"
          @update:model-value="resizeDensity"
        />
        <Popover
          v-if="resolvedOptions.setting"
          v-model:open="settingsOpen"
          trigger="click"
          placement="bottom"
          size="sm"
          title="列设置"
          width="220"
        >
          <Button
            type="text"
            size="sm"
          >
            列设置（{{ hiddenColumns }}）
          </Button>
          <template #content>
            <div class="ud-pro-table__columns">
              <Checkbox
                v-for="column in settingsColumns"
                :key="column.key"
                :model-value="visibility[column.key] !== false"
                @update:model-value="value => setColumnVisible(column.key, value)"
              >
                {{ column.label }}
              </Checkbox>
              <Button
                type="text"
                size="sm"
                class="ud-pro-table__reset-columns"
                @click="resetColumns"
              >
                恢复默认
              </Button>
            </div>
          </template>
        </Popover>
        <Button
          v-if="resolvedOptions.fullscreen"
          type="text"
          size="sm"
          @click="toggleFullscreen"
        >
          {{ fullscreen ? '退出全屏' : '全屏' }}
        </Button>
      </div>
    </header>

    <Spin
      class="ud-pro-table__spin"
      :spinning="loading"
    >
      <Table
        v-model:selected="selected"
        :data="pageData"
        :columns="tableColumns"
        :size="size"
        :row-key="rowKey"
        :bordered="bordered"
        :striped="striped"
        :height="height"
        :selectable="selectable"
        manual-sorting
        :empty-text="error || emptyText"
        @sort-change="onSortChange"
      >
        <template #cell="{ column, value, row, index }">
          <span
            v-if="column?.key === '__index'"
            class="ud-pro-table__index"
          >{{ rowNumber(index) }}</span>
          <Tag
            v-else-if="isTag(column)"
            size="sm"
            :color="tagColorOf(column, value, row, index)"
          >
            {{ formatCell(column, value, row, index) }}
          </Tag>
          <slot
            v-else
            name="cell"
            :column="column"
            :value="value"
            :row="row"
            :index="index"
          >
            <span
              class="ud-pro-table__cell"
              :class="{ 'ud-pro-table__cell--ellipsis': (column as ProTableColumn | undefined)?.ellipsis }"
              :title="(column as ProTableColumn | undefined)?.tooltip || String(value ?? '')"
            >{{ formatCell(column, value, row, index) }}</span>
          </slot>
        </template>
        <template
          v-if="slots.expand"
          #expand="{ row }"
        >
          <slot
            name="expand"
            :row="row"
          />
        </template>
        <template
          v-if="slots.summary"
          #summary="{ columns: summaryColumns, data: summaryData }"
        >
          <slot
            name="summary"
            :columns="summaryColumns"
            :data="summaryData"
          />
        </template>
        <template
          v-if="slots.batch"
          #batch="{ selected: keys, clear }"
        >
          <slot
            name="batch"
            :selected="keys"
            :clear="clear"
          />
        </template>
      </Table>
    </Spin>

    <Pagination
      v-if="paginationEnabled && resolvedTotal > 0"
      :page="page"
      :page-size="pageSize"
      :total="resolvedTotal"
      :page-sizes="pageSizeOptions"
      :show-total="showPaginationTotal"
      size="md"
      class="ud-pro-table__pagination"
      @update:page="onPage"
      @update:page-size="resizePageSize"
    />
  </section>
</template>
