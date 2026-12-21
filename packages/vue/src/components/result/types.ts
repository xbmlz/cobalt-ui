import type { Component } from 'vue'

export type ResultStatus = 'success' | 'error' | 'info' | 'warning' | '404' | '403' | '500'

export interface ResultProps {
  status?: ResultStatus
  title?: string
  subTitle?: string
  icon?: Component
}
