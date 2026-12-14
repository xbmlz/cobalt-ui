export type DatePickerType = 'date' | 'month' | 'year'

export type DatePickerValue = string | [string, string] | null

export interface DatePickerShortcut {
  label: string
  value: Exclude<DatePickerValue, null>
}
