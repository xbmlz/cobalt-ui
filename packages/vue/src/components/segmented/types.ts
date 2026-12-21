import type { Component } from 'vue'

export type SegmentedValue = string | number
export type SegmentedSize = 'sm' | 'md' | 'lg'

export interface SegmentedOption {
  label?: string
  value: SegmentedValue
  icon?: Component
  disabled?: boolean
}

export interface SegmentedProps {
  options?: SegmentedOption[]
  disabled?: boolean
  size?: SegmentedSize
  block?: boolean
  vertical?: boolean
  ariaLabel?: string
}
