<script setup lang="ts">
import type { ColumnDef, SortingState, Updater } from '@tanstack/vue-table'
import type { TableColumn, TableRow, TableSize } from './types'
import { Down, Right, Up } from '@icon-park/vue-next'
import { coreFeatures, createSortedRowModel, rowSortingFeature, sortFn_alphanumeric, sortFn_datetime, sortFn_text, useTable } from '@tanstack/vue-table'
import { computed, shallowRef } from 'vue'
import CheckBox from '../../internal/check-box.vue'
import ParkIcon from '../../internal/park-icon.vue'

/*
 * Specified in table.md: header text is 14px Medium in N600, body text 14px Regular,
 * the three row sizes use 8 / 12 / 16px vertical padding, borders and stripes are
 * optional, and a sortable column cycles ascending, descending, then back to the
 * original order with only one column sorted at a time. Infinite nesting of header
 * levels uses a centered group header. Row hover follows the table setting.
 */
const {
  data,
  columns,
  size = 'default',
  bordered = false,
  striped = false,
  selectable = false,
  rowKey = 'id',
  tree = false,
  expandable = false,
  summaryPosition = 'bottom',
  height,
  emptyText = 'No data',
} = defineProps<{
  data: TableRow[]
  columns: TableColumn[]
  size?: TableSize
  bordered?: boolean
  striped?: boolean
  /** Shows the 40px selection column and the batch bar. */
  selectable?: boolean
  /** Field that identifies a row for selection. */
  rowKey?: string
  /** Rows carry `children`; the first column grows an expand toggle and indentation. */
  tree?: boolean
  /** Shows the 28px expand column; the `expand` slot fills the nested row. */
  expandable?: boolean
  /** Where the `summary` slot row sits. */
  summaryPosition?: 'top' | 'bottom'
  /** Caps the table height; the body scrolls inside and the header stays pinned. */
  height?: number | string
  emptyText?: string
}>()

const emit = defineEmits<{
  /** The active sort column changed; direction is null when sorting is cleared. */
  sortChange: [key: string | null, direction: 'asc' | 'desc' | null]
}>()

const sorting = shallowRef<SortingState>([])
const selected = defineModel<string[]>('selected', {
  default: () => [],
})
const expandedKeys = shallowRef<Set<string>>(new Set())

interface FlatRow {
  row: TableRow
  depth: number
}

function childrenOf(row: TableRow): TableRow[] {
  return Array.isArray(row.children)
    ? row.children as TableRow[]
    : []
}

function flattenRows(nodes: TableRow[], expanded: Set<string>, depth = 0): FlatRow[] {
  return nodes.flatMap((row) => {
    const children = childrenOf(row)
    const rows: FlatRow[] = [
      { row, depth },
    ]
    if (children.length && expanded.has(keyOf(row)))
      rows.push(...flattenRows(children, expanded, depth + 1))
    return rows
  })
}

const flatRows = computed(() => (tree
  ? flattenRows(data, expandedKeys.value)
  : data.map(row => ({
      row,
      depth: 0,
    }))))
const depthOf = computed(() => new Map(flatRows.value.map(item => [
  keyOf(item.row),
  item.depth,
])))
const firstColumnKey = computed(() => flattenColumns(columns)[0]?.key)

function isExpanded(key: string) {
  return expandedKeys.value.has(key)
}

function toggleExpand(key: string) {
  const next = new Set(expandedKeys.value)
  if (next.has(key))
    next.delete(key)
  else
    next.add(key)
  expandedKeys.value = next
}

const selectionWidth = computed(() => (selectable ? 40 : 0))
const expandWidth = computed(() => (expandable ? 28 : 0))
const expandedRowKeys = shallowRef<Set<string>>(new Set())

function isRowExpanded(key: string) {
  return expandedRowKeys.value.has(key)
}

function toggleRowExpand(key: string) {
  const next = new Set(expandedRowKeys.value)
  if (next.has(key))
    next.delete(key)
  else
    next.add(key)
  expandedRowKeys.value = next
}

function keyOf(row: TableRow): string {
  return String(row[rowKey] ?? '')
}

function toggleRow(key: string) {
  selected.value = selected.value.includes(key)
    ? selected.value.filter(item => item !== key)
    : [...selected.value, key]
}

function clearSelection() {
  selected.value = []
}

function toColumnDef(column: TableColumn): ColumnDef<any, TableRow> {
  if (column.children?.length) {
    return {
      id: column.key,
      header: column.label,
      columns: column.children.map(toColumnDef),
    }
  }
  return {
    id: column.key,
    accessorFn: (row: TableRow) => row[column.key],
    header: column.label,
    enableSorting: (column.sortable ?? false) && !tree,
    // table.md: the first click sorts ascending.
    sortDescFirst: false,
    meta: column,
  }
}

const columnDefs = computed(() => columns.map(toColumnDef))

function onSortingChange(updater: Updater<SortingState>) {
  const next = typeof updater === 'function'
    ? updater(sorting.value)
    : updater
  sorting.value = next
  const first = next[0]
  emit('sortChange', first?.id ?? null, first
    ? (first.desc
        ? 'desc'
        : 'asc')
    : null)
}

const table = useTable({
  features: {
    ...coreFeatures,
    rowSortingFeature,
    sortedRowModel: createSortedRowModel(),
    sortFns: {
      alphanumeric: sortFn_alphanumeric,
      datetime: sortFn_datetime,
      text: sortFn_text,
    },
  },
  data: computed(() => flatRows.value.map(item => item.row)),
  columns: columnDefs,
  state: computed(() => ({ sorting: sorting.value })),
  onSortingChange,
} as any)

const visibleKeys = computed(() => table.getRowModel().rows.map(row => keyOf(row.original)))
const allSelected = computed(() => visibleKeys.value.length > 0 && visibleKeys.value.every(key => selected.value.includes(key)))
const someSelected = computed(() => !allSelected.value && visibleKeys.value.some(key => selected.value.includes(key)))

function toggleAll() {
  selected.value = allSelected.value
    ? selected.value.filter(key => !visibleKeys.value.includes(key))
    : [
        ...new Set([
          ...selected.value,
          ...visibleKeys.value,
        ]),
      ]
}

type MetaSource = {
  columnDef?: { meta?: unknown }
  column?: { columnDef?: { meta?: unknown } }
}

/** v9 exposes columnDef on both headers and their column; SSR may only carry one. */
function metaOf(source: MetaSource): TableColumn | undefined {
  const def = source.columnDef ?? source.column?.columnDef
  return def?.meta as TableColumn | undefined
}

function flattenColumns(items: TableColumn[]): TableColumn[] {
  return items.flatMap(column => (column.children?.length
    ? flattenColumns(column.children)
    : [column]))
}

function pxOf(width?: number | string): number {
  if (typeof width === 'number')
    return width
  if (typeof width === 'string')
    return Number.parseFloat(width) || 0
  return 0
}

/** Sticky offsets for fixed columns, measured from the nearest table edge. */
const fixedOffsets = computed(() => {
  const leaves = flattenColumns(columns)
  const left: Record<string, number> = {}
  // A selection column and an expand column sit at the left edge, so fixed-left columns start after them.
  let total = selectionWidth.value + expandWidth.value
  for (const column of leaves) {
    if (column.fixed === 'left') {
      left[column.key] = total
      total += pxOf(column.width)
    }
  }
  const right: Record<string, number> = {}
  total = 0
  for (const column of [...leaves].reverse()) {
    if (column.fixed === 'right') {
      right[column.key] = total
      total += pxOf(column.width)
    }
  }
  return { left, right }
})

function fixedStyle(meta: TableColumn | undefined) {
  if (!meta)
    return {}
  if (meta.fixed === 'left')
    return { left: `${fixedOffsets.value.left[meta.key] ?? 0}px` }
  if (meta.fixed === 'right')
    return { right: `${fixedOffsets.value.right[meta.key] ?? 0}px` }
  return {}
}

function headerStyle(header: MetaSource) {
  const meta = metaOf(header)
  return {
    width: typeof meta?.width === 'number'
      ? `${meta.width}px`
      : meta?.width,
    minWidth: typeof meta?.minWidth === 'number'
      ? `${meta.minWidth}px`
      : meta?.minWidth,
    textAlign: meta?.align,
    ...fixedStyle(meta),
  }
}

function cellStyle(cell: MetaSource) {
  const meta = metaOf(cell)
  return {
    textAlign: meta?.align,
    ...fixedStyle(meta),
  }
}

function leafCount(items: TableColumn[]): number {
  return items.reduce((total, column) => total + (column.children?.length
    ? leafCount(column.children)
    : 1), 0)
}

const columnCount = computed(() => leafCount(columns))

const scrollable = computed(() => height !== undefined)
const rootStyle = computed(() => (height === undefined
  ? {}
  : {
      height: typeof height === 'number'
        ? `${height}px`
        : height,
    }))

function toggleSort(header: { column: { getCanSort: () => boolean, getToggleSortingHandler: () => ((event: unknown) => void) | undefined } }, event: MouseEvent) {
  if (!header.column.getCanSort())
    return
  header.column.getToggleSortingHandler()?.(event)
}
</script>

<template>
  <div
    class="ud-table"
    :class="[
      `ud-table--${size}`,
      {
        'ud-table--bordered': bordered,
        'ud-table--striped': striped,
        'ud-table--scroll': scrollable,
      },
    ]"
    :style="rootStyle"
  >
    <table class="ud-table__table">
      <thead class="ud-table__head">
        <tr
          v-for="(group, groupIndex) in table.getHeaderGroups()"
          :key="group.id"
        >
          <!-- table.md: the selection column is 40px wide and sits at the far left. -->
          <th
            v-if="selectable && groupIndex === 0"
            class="ud-table__th ud-table__selection is-fixed-left"
            :rowspan="table.getHeaderGroups().length"
            :style="{ width: '40px', left: '0px' }"
          >
            <CheckBox
              :checked="allSelected"
              :indeterminate="someSelected"
              @click="toggleAll"
            />
          </th>
          <!-- table.md: the expand column is 28px and sits right of the selection column. -->
          <th
            v-if="expandable && groupIndex === 0"
            class="ud-table__th ud-table__expand"
            :rowspan="table.getHeaderGroups().length"
            :style="{ width: '28px' }"
          />
          <th
            v-for="header in group.headers"
            :key="header.id"
            class="ud-table__th"
            :class="{
              'is-sortable': header.column.getCanSort(),
              'is-sorted': header.column.getIsSorted(),
              'is-fixed-left': metaOf(header)?.fixed === 'left',
              'is-fixed-right': metaOf(header)?.fixed === 'right',
            }"
            :colspan="header.colSpan"
            :style="headerStyle(header)"
            @click="toggleSort(header, $event)"
          >
            <span
              v-if="!header.isPlaceholder"
              class="ud-table__th-content"
            >
              {{ header.column.columnDef.header }}
              <span
                v-if="header.column.getCanSort()"
                class="ud-table__sort"
              >
                <ParkIcon
                  :icon="Up"
                  :class="{ 'is-active': header.column.getIsSorted() === 'asc' }"
                />
                <ParkIcon
                  :icon="Down"
                  :class="{ 'is-active': header.column.getIsSorted() === 'desc' }"
                />
              </span>
            </span>
          </th>
        </tr>
        <tr
          v-if="summaryPosition === 'top' && $slots.summary"
          class="ud-table__summary-row"
        >
          <td :colspan="columnCount + (selectable ? 1 : 0) + (expandable ? 1 : 0)">
            <slot
              name="summary"
              :columns="columns"
              :data="data"
            />
          </td>
        </tr>
      </thead>
      <tbody class="ud-table__body">
        <template
          v-for="row in table.getRowModel().rows"
          :key="row.id"
        >
          <tr
            class="ud-table__row"
            :class="{ 'is-expanded': tree && isExpanded(keyOf(row.original)) }"
          >
            <td
              v-if="selectable"
              class="ud-table__td ud-table__selection is-fixed-left"
              :style="{ width: '40px', left: '0px' }"
            >
              <CheckBox
                :checked="selected.includes(keyOf(row.original))"
                @click="toggleRow(keyOf(row.original))"
              />
            </td>
            <!-- table.md: the expand icon column sits right of the selection column. -->
            <td
              v-if="expandable"
              class="ud-table__td ud-table__expand"
              :style="{ width: '28px' }"
            >
              <button
                type="button"
                class="ud-table__expand-toggle"
                :aria-label="isRowExpanded(keyOf(row.original)) ? 'Collapse' : 'Expand'"
                @click="toggleRowExpand(keyOf(row.original))"
              >
                <ParkIcon :icon="isRowExpanded(keyOf(row.original)) ? Down : Right" />
              </button>
            </td>
            <td
              v-for="cell in row.getAllCells()"
              :key="cell.id"
              class="ud-table__td"
              :class="{
                'is-fixed-left': metaOf(cell)?.fixed === 'left',
                'is-fixed-right': metaOf(cell)?.fixed === 'right',
              }"
              :style="cellStyle(cell)"
            >
              <!-- table.md: the tree toggle lives in the first column and indents by depth. -->
              <span
                v-if="tree && metaOf(cell)?.key === firstColumnKey"
                class="ud-table__tree"
                :style="{ paddingLeft: `${(depthOf.get(keyOf(row.original)) ?? 0) * 16}px` }"
              >
                <button
                  v-if="childrenOf(row.original).length"
                  type="button"
                  class="ud-table__tree-toggle"
                  @click.stop="toggleExpand(keyOf(row.original))"
                >
                  <ParkIcon :icon="isExpanded(keyOf(row.original)) ? Down : Right" />
                </button>
                <span
                  v-else
                  class="ud-table__tree-spacer"
                />
              </span>
              <slot
                name="cell"
                :row="row.original"
                :column="metaOf(cell)"
                :value="cell.getValue()"
                :index="row.index"
              >
                {{ cell.getValue() ?? '' }}
              </slot>
            </td>
          </tr>
          <tr
            v-if="expandable && isRowExpanded(keyOf(row.original))"
            class="ud-table__nested"
          >
            <td :colspan="columnCount + (selectable ? 1 : 0) + 1">
              <slot
                name="expand"
                :row="row.original"
              />
            </td>
          </tr>
        </template>
        <tr v-if="!table.getRowModel().rows.length">
          <td
            class="ud-table__empty"
            :colspan="columnCount"
          >
            {{ emptyText }}
          </td>
        </tr>
      </tbody>
      <tfoot v-if="summaryPosition === 'bottom' && $slots.summary">
        <tr class="ud-table__summary-row">
          <td :colspan="columnCount + (selectable ? 1 : 0) + (expandable ? 1 : 0)">
            <slot
              name="summary"
              :columns="columns"
              :data="data"
            />
          </td>
        </tr>
      </tfoot>
    </table>
    <!-- table.md: the batch bar slides out once rows are selected and sticks to the bottom. -->
    <div
      v-if="selectable && selected.length"
      class="ud-table__batch"
    >
      <span class="ud-table__batch-count">{{ selected.length }} selected</span>
      <slot
        name="batch"
        :selected="selected"
        :clear="clearSelection"
      />
      <button
        type="button"
        class="ud-table__batch-clear"
        @click="clearSelection"
      >
        Clear
      </button>
    </div>
  </div>
</template>
