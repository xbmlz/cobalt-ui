<script setup lang="ts">
import type { ColumnDef, SortingState, Updater } from '@tanstack/vue-table'
import type { TableColumn, TableRow, TableSize } from './types'
import { Down, Up } from '@icon-park/vue-next'
import { coreFeatures, createSortedRowModel, rowSortingFeature, sortFn_alphanumeric, sortFn_datetime, sortFn_text, useTable } from '@tanstack/vue-table'
import { computed, shallowRef } from 'vue'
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
  height,
  emptyText = 'No data',
} = defineProps<{
  data: TableRow[]
  columns: TableColumn[]
  size?: TableSize
  bordered?: boolean
  striped?: boolean
  /** Caps the table height; the body scrolls inside and the header stays pinned. */
  height?: number | string
  emptyText?: string
}>()

const emit = defineEmits<{
  /** The active sort column changed; direction is null when sorting is cleared. */
  sortChange: [key: string | null, direction: 'asc' | 'desc' | null]
}>()

const sorting = shallowRef<SortingState>([])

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
    enableSorting: column.sortable ?? false,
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
  data: computed(() => data),
  columns: columnDefs,
  state: computed(() => ({ sorting: sorting.value })),
  onSortingChange,
} as any)

type MetaSource = {
  columnDef?: { meta?: unknown }
  column?: { columnDef?: { meta?: unknown } }
}

/** v9 exposes columnDef on both headers and their column; SSR may only carry one. */
function metaOf(source: MetaSource): TableColumn | undefined {
  const def = source.columnDef ?? source.column?.columnDef
  return def?.meta as TableColumn | undefined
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
  }
}

function cellStyle(cell: MetaSource) {
  const meta = metaOf(cell)
  return {
    textAlign: meta?.align,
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
          v-for="group in table.getHeaderGroups()"
          :key="group.id"
        >
          <th
            v-for="header in group.headers"
            :key="header.id"
            class="ud-table__th"
            :class="{
              'is-sortable': header.column.getCanSort(),
              'is-sorted': header.column.getIsSorted(),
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
      </thead>
      <tbody class="ud-table__body">
        <tr
          v-for="row in table.getRowModel().rows"
          :key="row.id"
          class="ud-table__row"
        >
          <td
            v-for="cell in row.getAllCells()"
            :key="cell.id"
            class="ud-table__td"
            :style="cellStyle(cell)"
          >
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
        <tr v-if="!table.getRowModel().rows.length">
          <td
            class="ud-table__empty"
            :colspan="columnCount"
          >
            {{ emptyText }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
