export interface CascaderOption {
  value: string
  label: string
  children?: CascaderOption[]
  disabled?: boolean
  /** Defaults to true. A parent set to false only expands its children and cannot be the result. */
  selectable?: boolean
  /** Lazy-loading leaf marker; false means the option can load children with loadData. */
  isLeaf?: boolean
}
