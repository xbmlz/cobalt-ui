<script setup lang="ts">
import type { DatePickerValue, SelectOption, TableColumn, TableRow, TableSize } from '@universe-ui/vue'
import type {
  ProTableBatchAction,
  ProTableColumn,
  ProTableColumnState,
  ProTableColumnStateMap,
  ProTableEditableConfig,
  ProTableOptions,
  ProTablePagination,
  ProTableRequest,
  ProTableRequestParams,
  ProTableResponse,
  ProTableSaveHandler,
  ProTableSearchConfig,
  ProTableSearchField,
} from './types'
import { Button, Checkbox, DatePicker, Input, InputNumber, Pagination, Popover, Select, Spin, Switch, Table, Tag } from '@universe-ui/vue'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useSlots, useTemplateRef, watch } from 'vue'
import { normalizeRules, validateEditRules } from './validation'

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
  tree?: boolean
  expandable?: boolean
  groupBy?: string
  rowSortable?: boolean
  columnSortable?: boolean
  summaryPosition?: 'top' | 'bottom'
  searchCollapsible?: boolean
  searchDefaultCollapsed?: boolean
  searchCollapseLimit?: number
  persistKey?: string
  save?: ProTableSaveHandler
  batchActions?: ProTableBatchAction[]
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
  tree: false,
  expandable: false,
  rowSortable: false,
  columnSortable: false,
  summaryPosition: 'bottom',
  searchCollapsible: true,
  searchDefaultCollapsed: true,
  searchCollapseLimit: 3,
  persistKey: '',
  batchActions: () => [],
})

const emit = defineEmits<{
  'load': [params: ProTableRequestParams]
  'success': [response: ProTableResponse]
  'error': [error: unknown]
  'rowMove': [from: string, to: string]
  'columnMove': [from: string, to: string]
  'edit': [row: TableRow]
  'cancel': [row: TableRow]
  'save': [values: TableRow, original: TableRow]
  'batchAction': [key: string, selectedKeys: string[], rows: TableRow[]]
  'update:data': [data: TableRow[]]
}>()

const selected = defineModel<string[]>('selected', {
  default: () => [],
})
const columnState = defineModel<ProTableColumnStateMap>('columnState', {
  default: () => ({}),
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
let activeController: AbortController | undefined

const editingKey = ref<string | null>(null)
const draft = ref<TableRow>({})
const saving = ref(false)
const rowOverrides = ref<Record<string, TableRow>>({})
const editErrors = ref<Record<string, string>>({})
const batchLoadingKey = ref<string | null>(null)

const size = ref<TableSize>(props.size)
const densityOptions: SelectOption[] = [
  { value: 'compact', label: '紧凑' },
  { value: 'default', label: '默认' },
  { value: 'loose', label: '宽松' },
]
const fullscreen = ref(false)
const settingsOpen = ref(false)
const draggingColumnKey = ref<string | null>(null)
const dragOverColumnKey = ref<string | null>(null)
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

const searchCollapsed = ref(props.searchDefaultCollapsed)
const searchCollapseLimit = computed(() => Math.max(1, props.searchCollapseLimit))
const searchCollapsible = computed(() => props.searchCollapsible && resolvedSearchFields.value.length > searchCollapseLimit.value)
const displayedSearchFields = computed(() => searchCollapsible.value && searchCollapsed.value
  ? resolvedSearchFields.value.slice(0, searchCollapseLimit.value)
  : resolvedSearchFields.value)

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

const settingsColumns = computed(() => flattenColumns(props.columns))
const storageKey = computed(() => props.persistKey
  ? `ud-pro-table:${props.persistKey}`
  : '')
function columnStateEntry(key: string) {
  return columnState.value[key]
}
function columnVisible(column: ProTableColumn) {
  const entry = columnStateEntry(column.key)
  if (typeof entry === 'boolean')
    return entry
  if (entry && typeof entry === 'object' && typeof entry.show === 'boolean')
    return entry.show
  return !column.hideInTable
}
function columnOrderOf(column: ProTableColumn): number | undefined {
  if (column.children?.length) {
    const orders = flattenColumns(column.children)
      .map(child => columnOrderOf(child))
      .filter((order): order is number => order != null)
    return orders.length
      ? Math.min(...orders)
      : undefined
  }
  const entry = columnStateEntry(column.key)
  if (entry && typeof entry === 'object' && typeof entry.order === 'number' && Number.isFinite(entry.order))
    return entry.order
  return undefined
}
function sortByColumnOrder(list: ProTableColumn[]) {
  if (!list.some(column => columnOrderOf(column) != null))
    return list
  return list
    .map((column, index) => ({
      column,
      index,
      order: columnOrderOf(column),
    }))
    .sort((a, b) => {
      if (a.order != null && b.order != null && a.order !== b.order)
        return a.order - b.order
      if (a.order != null && b.order == null)
        return -1
      if (a.order == null && b.order != null)
        return 1
      return a.index - b.index
    })
    .map(item => item.column)
}
const orderedSettingsColumns = computed(() => sortByColumnOrder(settingsColumns.value))
const columnVisibility = computed<Record<string, boolean>>(() => {
  const result: Record<string, boolean> = {}
  for (const column of settingsColumns.value)
    result[column.key] = columnVisible(column)
  return result
})
function visibleColumns(list: ProTableColumn[]): ProTableColumn[] {
  const visible = list.flatMap((column) => {
    if (!columnVisible(column))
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
  return sortByColumnOrder(visible)
}

const indexColumn: ProTableColumn = {
  key: '__index',
  label: '序号',
  width: 56,
  align: 'center',
}

const actionColumn: ProTableColumn = {
  key: '__actions',
  label: '操作',
  width: 112,
  align: 'center',
}

const hasEditableColumns = computed(() => flattenColumns(visibleColumns(props.columns)).some(column => Boolean(column.editable)))

const tableColumns = computed(() => {
  const columns = visibleColumns(props.columns)
  const result: ProTableColumn[] = props.showIndex
    ? [indexColumn, ...columns]
    : columns
  return hasEditableColumns.value
    ? [...result, actionColumn]
    : result
})
const visibleColumnCount = computed(() => tableColumns.value.length)

function rowKeyOf(row: TableRow) {
  const key = row[props.rowKey]
  return key == null
    ? ''
    : String(key)
}

function applyRowOverrides(rows: TableRow[]): TableRow[] {
  return rows.map((row) => {
    const override = rowOverrides.value[rowKeyOf(row)]
    const children = Array.isArray(row.children)
      ? applyRowOverrides(row.children as TableRow[])
      : undefined
    if (!override && !children)
      return row
    return {
      ...row,
      ...(override ?? {}),
      ...(children
        ? { children }
        : {}),
    }
  })
}

const localSource = computed(() => applyRowOverrides(props.data ?? []))

function collectRowsByKeys(rows: TableRow[], keys: string[], result: TableRow[]) {
  for (const row of rows) {
    if (keys.includes(rowKeyOf(row)))
      result.push(row)
    if (Array.isArray(row.children))
      collectRowsByKeys(row.children as TableRow[], keys, result)
  }
}

const selectedRows = computed(() => {
  const result: TableRow[] = []
  const rows = props.request
    ? applyRowOverrides(remoteData.value)
    : localSource.value
  collectRowsByKeys(rows, selected.value, result)
  return result
})

function batchActionDisabled(action: ProTableBatchAction, keys: string[]) {
  const disabled = action.disabled
  return typeof disabled === 'function'
    ? disabled(keys, selectedRows.value)
    : Boolean(disabled)
}

async function runBatchAction(action: ProTableBatchAction, keys: string[], clear: () => void) {
  if (batchLoadingKey.value || batchActionDisabled(action, keys))
    return
  const selectedKeys = [...keys]
  const rows = selectedRows.value
  batchLoadingKey.value = action.key
  try {
    if (action.onClick) {
      const result = await action.onClick(selectedKeys, rows, clear)
      if (result === false)
        return
    }
    if (action.clearOnSuccess)
      clear()
    emit('batchAction', action.key, selectedKeys, rows)
  }
  catch (cause) {
    emit('error', cause)
  }
  finally {
    if (batchLoadingKey.value === action.key)
      batchLoadingKey.value = null
  }
}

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

const pageData = computed(() => (props.request
  ? applyRowOverrides(remoteData.value)
  : localPage.value))

const rowOffset = computed(() => (paginationEnabled.value
  ? (page.value - 1) * pageSize.value
  : 0))

async function load() {
  if (!props.request) {
    loading.value = false
    error.value = ''
    return
  }
  activeController?.abort()
  const controller = new AbortController()
  activeController = controller
  const sequence = ++requestSequence
  loading.value = true
  error.value = ''
  emit('load', { ...requestParams.value })
  try {
    const response = await props.request({ ...requestParams.value, signal: controller.signal })
    if (sequence !== requestSequence || controller.signal.aborted)
      return
    if (response.success === false)
      throw new Error(response.message || '数据加载失败')
    rowOverrides.value = {}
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
  const current = columnStateEntry(key)
  columnState.value = {
    ...columnState.value,
    [key]: current && typeof current === 'object'
      ? { ...current, show: value }
      : value,
  }
}

function applyColumnOrder(keys: string[]) {
  const next: ProTableColumnStateMap = {}
  for (const [index, key] of keys.entries()) {
    const column = settingsColumns.value.find(item => item.key === key)
    if (!column)
      continue
    const current = columnStateEntry(key)
    const base = current && typeof current === 'object'
      ? current
      : {}
    next[key] = {
      ...base,
      show: columnVisible(column),
      order: index,
    }
  }
  for (const [key, value] of Object.entries(columnState.value)) {
    if (!(key in next))
      next[key] = value
  }
  columnState.value = next
}

function onColumnDragStart(event: DragEvent, key: string) {
  draggingColumnKey.value = key
  dragOverColumnKey.value = key
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', key)
  }
}

function onColumnDragOver(event: DragEvent, key: string) {
  if (!draggingColumnKey.value)
    return
  event.preventDefault()
  if (event.dataTransfer)
    event.dataTransfer.dropEffect = 'move'
  dragOverColumnKey.value = key
}

function onColumnDragLeave(key: string) {
  if (dragOverColumnKey.value === key)
    dragOverColumnKey.value = null
}

function onColumnDrop(event: DragEvent, key: string) {
  event.preventDefault()
  const sourceKey = draggingColumnKey.value ?? event.dataTransfer?.getData('text/plain') ?? null
  dragOverColumnKey.value = null
  draggingColumnKey.value = null
  if (!sourceKey || sourceKey === key)
    return
  const keys = orderedSettingsColumns.value.map(column => column.key)
  const from = keys.indexOf(sourceKey)
  const to = keys.indexOf(key)
  if (from < 0 || to < 0)
    return
  const [moved] = keys.splice(from, 1)
  if (moved == null)
    return
  keys.splice(to, 0, moved)
  applyColumnOrder(keys)
}

function onColumnDragEnd() {
  draggingColumnKey.value = null
  dragOverColumnKey.value = null
}

function resetColumns() {
  columnState.value = Object.fromEntries(settingsColumns.value.map(column => [column.key, !column.hideInTable]))
}

function restoreColumnState() {
  if (!storageKey.value)
    return
  try {
    const raw = localStorage.getItem(storageKey.value)
    if (!raw)
      return
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const persisted: ProTableColumnStateMap = {}
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === 'boolean') {
        persisted[key] = value
      }
      else if (value && typeof value === 'object') {
        const record = value as Record<string, unknown>
        const entry: ProTableColumnState = {}
        if (typeof record.show === 'boolean')
          entry.show = record.show
        if (typeof record.order === 'number' && Number.isFinite(record.order))
          entry.order = record.order
        if (Object.keys(entry).length)
          persisted[key] = entry
      }
    }
    columnState.value = {
      ...persisted,
      ...columnState.value,
    }
  }
  catch {
    // Storage may be unavailable or contain stale JSON; defaults remain usable.
  }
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

function editableConfig(column?: TableColumn): ProTableEditableConfig | null {
  const editable = (column as ProTableColumn | undefined)?.editable
  if (!editable)
    return null
  return typeof editable === 'object'
    ? editable
    : {}
}

function editTypeOf(column?: TableColumn) {
  const config = editableConfig(column)
  if (config?.type)
    return config.type
  const valueType = (column as ProTableColumn | undefined)?.valueType
  if (valueType === 'money')
    return 'number'
  if (valueType === 'date')
    return 'date'
  if (valueType === 'boolean')
    return 'switch'
  return 'input'
}

function editPlaceholder(column?: TableColumn) {
  const config = editableConfig(column)
  if (config?.placeholder)
    return config.placeholder
  const label = column?.label ?? ''
  return editTypeOf(column) === 'select'
    ? `请选择${label}`
    : `请输入${label}`
}

function isEditingRow(row: TableRow) {
  return editingKey.value !== null && rowKeyOf(row) === editingKey.value
}

function setDraft(key: string, value: unknown) {
  draft.value = {
    ...draft.value,
    [key]: value,
  }
  if (editErrors.value[key]) {
    const next = { ...editErrors.value }
    delete next[key]
    editErrors.value = next
  }
}

async function validateDraft() {
  const errors: Record<string, string> = {}
  for (const column of flattenColumns(visibleColumns(props.columns))) {
    const config = editableConfig(column)
    if (!config)
      continue
    const rules = normalizeRules(config.rules)
    if (config.required && !rules.some(rule => rule.required))
      rules.unshift({ required: true })
    if (!rules.length)
      continue
    const message = await validateEditRules(rules, draft.value[column.key], column.label || column.key)
    if (message)
      errors[column.key] = message
  }
  return errors
}

function draftText(key: string) {
  const value = draft.value[key]
  return value == null
    ? ''
    : String(value)
}

function draftNumber(key: string) {
  const value = draft.value[key]
  return typeof value === 'number'
    ? value
    : null
}

function draftSelect(key: string, multiple?: boolean) {
  const value = draft.value[key]
  if (multiple) {
    return Array.isArray(value)
      ? value as string[]
      : []
  }
  return typeof value === 'string'
    ? value
    : null
}

function draftDate(key: string) {
  const value = draft.value[key]
  if (typeof value === 'string' || Array.isArray(value))
    return value as DatePickerValue
  return null
}

function findRowByKey(rows: TableRow[], key: string): TableRow | undefined {
  for (const row of rows) {
    if (rowKeyOf(row) === key)
      return row
    if (Array.isArray(row.children)) {
      const found = findRowByKey(row.children as TableRow[], key)
      if (found)
        return found
    }
  }
}

function replaceRow(rows: TableRow[], key: string, next: TableRow): TableRow[] {
  return rows.map((row) => {
    if (rowKeyOf(row) === key) {
      return {
        ...row,
        ...next,
      }
    }
    if (Array.isArray(row.children)) {
      return {
        ...row,
        children: replaceRow(row.children as TableRow[], key, next),
      }
    }
    return row
  })
}

function startEdit(row: TableRow) {
  if (saving.value)
    return
  editingKey.value = rowKeyOf(row)
  draft.value = { ...row }
  editErrors.value = {}
  emit('edit', row)
}

function cancelEdit(row: TableRow) {
  if (saving.value)
    return
  editingKey.value = null
  draft.value = {}
  editErrors.value = {}
  emit('cancel', row)
}

async function saveEdit(row: TableRow) {
  if (saving.value)
    return
  const key = rowKeyOf(row)
  if (!key)
    return
  const original = findRowByKey(pageData.value, key) ?? row
  const values = { ...draft.value }
  saving.value = true
  try {
    const errors = await validateDraft()
    if (Object.keys(errors).length) {
      editErrors.value = errors
      return
    }
    editErrors.value = {}
    if (props.save) {
      const result = await props.save(values, original)
      if (result === false)
        return
    }
    if (editingKey.value !== key)
      return
    const next = {
      ...original,
      ...values,
    }
    rowOverrides.value = {
      ...rowOverrides.value,
      [key]: next,
    }
    editingKey.value = null
    draft.value = {}
    if (!props.request)
      emit('update:data', replaceRow(props.data ?? [], key, next))
    emit('save', next, original)
  }
  catch (cause) {
    emit('error', cause)
  }
  finally {
    saving.value = false
  }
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

watch(() => props.data, () => {
  rowOverrides.value = {}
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

watch([columnState, storageKey], ([state, key]) => {
  if (!key)
    return
  try {
    localStorage.setItem(key, JSON.stringify(state))
  }
  catch {
    // Persisting column settings is best-effort.
  }
}, { deep: true })

onMounted(() => {
  restoreColumnState()
  document.addEventListener('keydown', closeFullscreen)
  if (props.request)
    load()
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', closeFullscreen)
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
        v-for="field in displayedSearchFields"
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
        <Button
          v-if="searchCollapsible"
          type="text"
          @click="searchCollapsed = !searchCollapsed"
        >
          {{ searchCollapsed ? '展开' : '收起' }}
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
          :width="208"
        >
          <Button
            type="text"
            size="sm"
          >
            列设置（{{ visibleColumnCount }}）
          </Button>
          <template #content>
            <div class="ud-pro-table__columns">
              <div
                class="ud-pro-table__columns-list"
                role="list"
                aria-label="列顺序"
              >
                <div
                  v-for="column in orderedSettingsColumns"
                  :key="column.key"
                  class="ud-pro-table__column-item"
                  :class="{
                    'is-dragging': draggingColumnKey === column.key,
                    'is-over': dragOverColumnKey === column.key && draggingColumnKey !== column.key,
                  }"
                  role="listitem"
                  draggable="true"
                  @dragstart="onColumnDragStart($event, column.key)"
                  @dragover="onColumnDragOver($event, column.key)"
                  @dragleave="onColumnDragLeave(column.key)"
                  @drop="onColumnDrop($event, column.key)"
                  @dragend="onColumnDragEnd"
                >
                  <span
                    class="ud-pro-table__column-grip"
                    aria-hidden="true"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 48 48"
                      fill="currentColor"
                      focusable="false"
                    >
                      <circle
                        cx="15"
                        cy="10"
                        r="4"
                      />
                      <circle
                        cx="33"
                        cy="10"
                        r="4"
                      />
                      <circle
                        cx="15"
                        cy="24"
                        r="4"
                      />
                      <circle
                        cx="33"
                        cy="24"
                        r="4"
                      />
                      <circle
                        cx="15"
                        cy="38"
                        r="4"
                      />
                      <circle
                        cx="33"
                        cy="38"
                        r="4"
                      />
                    </svg>
                  </span>
                  <Checkbox
                    :model-value="columnVisibility[column.key] !== false"
                    @update:model-value="value => setColumnVisible(column.key, value)"
                  >
                    {{ column.label }}
                  </Checkbox>
                </div>
              </div>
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
        :tree="tree"
        :expandable="expandable"
        :group-by="groupBy"
        :row-sortable="rowSortable"
        :column-sortable="columnSortable"
        :summary-position="summaryPosition"
        manual-sorting
        :empty-text="error || emptyText"
        @sort-change="onSortChange"
        @row-move="(from, to) => emit('rowMove', from, to)"
        @column-move="(from, to) => emit('columnMove', from, to)"
      >
        <template #cell="{ column, value, row, index }">
          <span
            v-if="column?.key === '__index'"
            class="ud-pro-table__index"
          >{{ rowNumber(index) }}</span>
          <div
            v-else-if="column?.key === '__actions'"
            class="ud-pro-table__edit-actions"
          >
            <template v-if="isEditingRow(row)">
              <Button
                type="primary"
                size="sm"
                :loading="saving"
                @click="saveEdit(row)"
              >
                保存
              </Button>
              <Button
                type="text"
                size="sm"
                :disabled="saving"
                @click="cancelEdit(row)"
              >
                取消
              </Button>
            </template>
            <Button
              v-else
              type="text"
              size="sm"
              @click="startEdit(row)"
            >
              编辑
            </Button>
          </div>
          <div
            v-else-if="isEditingRow(row) && editableConfig(column)"
            class="ud-pro-table__edit-cell"
            :class="{ 'is-error': Boolean(editErrors[column.key]) }"
          >
            <Input
              v-if="editTypeOf(column) === 'input'"
              :model-value="draftText(column.key)"
              :placeholder="editPlaceholder(column)"
              :error="Boolean(editErrors[column.key])"
              size="sm"
              @update:model-value="value => setDraft(column.key, value)"
            />
            <InputNumber
              v-else-if="editTypeOf(column) === 'number'"
              :model-value="draftNumber(column.key)"
              :min="editableConfig(column)?.min"
              :max="editableConfig(column)?.max"
              :step="editableConfig(column)?.step"
              :placeholder="editPlaceholder(column)"
              :error="Boolean(editErrors[column.key])"
              size="sm"
              @update:model-value="value => setDraft(column.key, value)"
            />
            <Select
              v-else-if="editTypeOf(column) === 'select'"
              :model-value="draftSelect(column.key, editableConfig(column)?.multiple)"
              :options="editableConfig(column)?.options ?? []"
              :multiple="editableConfig(column)?.multiple"
              :placeholder="editPlaceholder(column)"
              :error="Boolean(editErrors[column.key])"
              size="sm"
              @update:model-value="value => setDraft(column.key, value)"
            />
            <Switch
              v-else-if="editTypeOf(column) === 'switch'"
              :model-value="Boolean(draft[column.key])"
              :error="Boolean(editErrors[column.key])"
              @update:model-value="value => setDraft(column.key, value)"
            />
            <DatePicker
              v-else-if="editTypeOf(column) === 'date'"
              :model-value="draftDate(column.key)"
              :type="editableConfig(column)?.dateType ?? 'date'"
              :placeholder="editPlaceholder(column)"
              :error="Boolean(editErrors[column.key])"
              size="sm"
              @update:model-value="value => setDraft(column.key, value)"
            />
            <span
              v-if="editErrors[column.key]"
              class="ud-pro-table__edit-error"
              role="alert"
            >{{ editErrors[column.key] }}</span>
          </div>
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
          v-if="slots.batch || batchActions.length"
          #batch="{ selected: keys, clear }"
        >
          <div class="ud-pro-table__batch-actions">
            <Button
              v-for="action in batchActions"
              :key="action.key"
              :type="action.type ?? 'secondary'"
              size="sm"
              :loading="batchLoadingKey === action.key"
              :disabled="batchLoadingKey !== null || batchActionDisabled(action, keys)"
              @click="runBatchAction(action, keys, clear)"
            >
              {{ action.label }}
            </Button>
            <slot
              name="batch"
              :selected="keys"
              :clear="clear"
            />
          </div>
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
