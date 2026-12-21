export type GridBreakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'

export type RowAlign = 'top' | 'middle' | 'bottom' | 'stretch'

export type RowJustify = 'start' | 'end' | 'center' | 'space-around' | 'space-between' | 'space-evenly'

export type RowGutterValue = number | Partial<Record<GridBreakpoint, number>>

export type RowGutter = RowGutterValue | RowGutterValue[]

export interface RowProps {
  /** Horizontal gutter, or `[horizontal, vertical]`; supports responsive breakpoint maps. */
  gutter?: RowGutter
  align?: RowAlign
  justify?: RowJustify
  wrap?: boolean
}

export interface ColSizeObject {
  span?: number
  offset?: number
  push?: number
  pull?: number
  order?: number
  flex?: number | string
}

export type ColSize = number | ColSizeObject

export interface ColProps {
  span?: number
  offset?: number
  push?: number
  pull?: number
  order?: number
  flex?: number | string
  xs?: ColSize
  sm?: ColSize
  md?: ColSize
  lg?: ColSize
  xl?: ColSize
  xxl?: ColSize
}
