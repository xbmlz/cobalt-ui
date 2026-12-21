export type SplitterLayout = 'horizontal' | 'vertical'

/** Percentage number (0–100) or a `%` / `px` string. */
export type SplitterSize = number | string

export interface SplitterCollapsibleConfig {
  /** Allow collapsing from the handle before the panel (left / top edge). */
  start?: boolean
  /** Allow collapsing from the handle after the panel (right / bottom edge). */
  end?: boolean
}

export type SplitterCollapsible = boolean | SplitterCollapsibleConfig

export interface SplitterProps {
  layout?: SplitterLayout
  /** Controlled panel sizes in percentages, bound with `v-model:sizes`. */
  sizes?: number[]
  /** Keyboard resize step in percentage points. */
  step?: number
  disabled?: boolean
  /** Accessible label for the splitter and its separator handles. */
  label?: string
}

export interface SplitterPanelProps {
  /** Controlled/initial panel size in percentage or pixel units. */
  size?: SplitterSize
  /** Initial panel size used when `size` is not provided. */
  defaultSize?: SplitterSize
  min?: SplitterSize
  max?: SplitterSize
  collapsible?: SplitterCollapsible
  resizable?: boolean
}
