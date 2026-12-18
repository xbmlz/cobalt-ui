import type { TableRow, TagColor } from '@universe-ui/vue'

export interface ProListTag {
  label: string
  color?: TagColor
}

export type ProListField = string | ((item: TableRow, index: number) => unknown)

export interface ProListMetas {
  title?: ProListField
  subtitle?: ProListField
  description?: ProListField
  avatar?: ProListField
  tags?: ProListField
  extra?: ProListField
}

export interface ProListRequestParams {
  current: number
  pageSize: number
  signal?: AbortSignal
  [key: string]: unknown
}

export interface ProListResponse<T extends TableRow = TableRow> {
  data: T[]
  total: number
  success?: boolean
  message?: string
}

export type ProListRequest<T extends TableRow = TableRow> = (
  params: ProListRequestParams,
) => Promise<ProListResponse<T>>

export interface ProListPagination {
  defaultPageSize?: number
  pageSizes?: number[]
  showTotal?: boolean
}
