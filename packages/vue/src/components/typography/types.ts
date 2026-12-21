export type TypographyType = 'secondary' | 'success' | 'warning' | 'danger'

export type TypographyEllipsis = boolean | { rows?: number }

export interface TypographyBaseProps {
  type?: TypographyType
  disabled?: boolean
  copyable?: boolean
  ellipsis?: TypographyEllipsis
  strong?: boolean
  italic?: boolean
  underline?: boolean
  delete?: boolean
  code?: boolean
  mark?: boolean
  keyboard?: boolean
}

export interface TypographyTitleProps extends TypographyBaseProps {
  level?: 1 | 2 | 3 | 4 | 5
}

export interface TypographyLinkProps extends Omit<TypographyBaseProps, 'copyable'> {
  href?: string
  target?: string
}
