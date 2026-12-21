import type { Component } from 'vue'
import type { ButtonType } from '../button/types'
import type { PopoverPlacement, PopoverTrigger } from '../popover/types'

export interface PopconfirmProps {
  title?: string
  description?: string
  okText?: string
  cancelText?: string
  okType?: ButtonType
  cancelType?: ButtonType
  showCancel?: boolean
  disabled?: boolean
  placement?: PopoverPlacement
  trigger?: PopoverTrigger
  icon?: Component
  width?: number | string
}
