import type { Component } from 'vue'

export type ProLayoutMode = 'side' | 'top'

export interface ProLayoutMenuItem {
  key: string
  label: string
  icon?: Component
  disabled?: boolean
  children?: ProLayoutMenuItem[]
}

export interface ProLayoutBreadcrumbItem {
  key?: string
  title: string
  href?: string
}
