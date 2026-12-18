import type { TagColor } from '@universe-ui/vue'

export type ProDescriptionsValueType = 'text' | 'money' | 'date' | 'boolean' | 'tag'

export interface ProDescriptionsItem {
  key: string
  label: string
  value?: unknown
  valueType?: ProDescriptionsValueType
  span?: number
  formatter?: (value: unknown, data: Record<string, unknown>, index: number) => string | number
  tagColor?: TagColor | ((value: unknown, data: Record<string, unknown>, index: number) => TagColor)
  emptyText?: string
}

export interface ProDescriptionsRequestParams {
  signal?: AbortSignal
  [key: string]: unknown
}

export type ProDescriptionsRequest = (
  params: ProDescriptionsRequestParams,
) => Promise<Record<string, unknown>>
