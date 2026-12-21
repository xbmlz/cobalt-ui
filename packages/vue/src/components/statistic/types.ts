export type StatisticValue = string | number
export type StatisticFormatter = (value: StatisticValue) => string

export interface StatisticProps {
  title?: string
  value?: StatisticValue
  precision?: number
  groupSeparator?: string
  decimalSeparator?: string
  prefix?: string
  suffix?: string
  formatter?: StatisticFormatter
}
