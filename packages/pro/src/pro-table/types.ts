import type { DatePickerType, SelectOption, TableColumn, TableRow, TagColor } from '@universe-ui/vue'

export type ProTableValueType = 'text' | 'money' | 'date' | 'boolean' | 'tag'

export type ProTableEditableType = 'input' | 'number' | 'select' | 'switch' | 'date'

export interface ProTableEditableConfig {
  type?: ProTableEditableType
  options?: SelectOption[]
  multiple?: boolean
  placeholder?: string
  min?: number
  max?: number
  step?: number
  dateType?: DatePickerType
}

export type ProTableSaveHandler = (
  values: TableRow,
  original: TableRow,
) => boolean | void | Promise<boolean | void>

export interface ProTableSearchConfig {
  type?: 'input' | 'select'
  options?: SelectOption[]
  placeholder?: string
}

export interface ProTableSearchField {
  name: string
  label: string
  type?: 'input' | 'select'
  options?: SelectOption[]
  placeholder?: string
  defaultValue?: string
}

export interface ProTableColumn extends TableColumn {
  valueType?: ProTableValueType
  formatter?: (value: unknown, row: TableRow, index: number) => string | number
  hideInTable?: boolean
  hideInSearch?: boolean
  searchable?: boolean | ProTableSearchConfig
  tagColor?: TagColor | ((value: unknown, row: TableRow, index: number) => TagColor)
  editable?: boolean | ProTableEditableConfig
  ellipsis?: boolean
  tooltip?: string
}

export interface ProTableRequestParams {
  current: number
  pageSize: number
  /** Aborted when a newer request starts or the table unmounts. */
  signal?: AbortSignal
  [key: string]: unknown
}

export interface ProTableResponse<T extends TableRow = TableRow> {
  data: T[]
  total: number
  success?: boolean
  message?: string
}

export type ProTableRequest<T extends TableRow = TableRow> = (
  params: ProTableRequestParams,
) => Promise<ProTableResponse<T>>

export interface ProTablePagination {
  defaultPageSize?: number
  pageSizes?: number[]
  showTotal?: boolean
}

export interface ProTableOptions {
  reload?: boolean
  density?: boolean
  setting?: boolean
  fullscreen?: boolean
}

export interface ProTableSorter {
  field: string
  order: 'asc' | 'desc'
}
