import type { DatePickerType, FormRule, SelectOption } from '@universe-ui/vue'

export type ProFormFieldType = 'input' | 'textarea' | 'number' | 'select' | 'switch' | 'date' | 'slot'

export interface ProFormField {
  name: string
  label: string
  type?: ProFormFieldType
  placeholder?: string
  options?: SelectOption[]
  multiple?: boolean
  min?: number
  max?: number
  step?: number
  clearable?: boolean
  dateType?: DatePickerType
  defaultValue?: unknown
  span?: number
  required?: boolean
  disabled?: boolean
  help?: string
  info?: string
  rules?: FormRule | FormRule[]
}

export interface ProFormFieldSlotProps {
  field: ProFormField
  value: unknown
  setValue: (value: unknown) => void
}

export type ProFormSubmitHandler = (values: Record<string, unknown>) => boolean | void | Promise<boolean | void>
