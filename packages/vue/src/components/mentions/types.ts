export type MentionsSize = 'sm' | 'md' | 'lg'

export interface MentionsOption {
  value: string
  label?: string
  disabled?: boolean
}

export type MentionsFilterOption = false | ((option: MentionsOption, query: string) => boolean)

export interface MentionsProps {
  options?: MentionsOption[]
  prefix?: string | string[]
  split?: string
  filterOption?: MentionsFilterOption
  notFoundContent?: string
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  rows?: number
  maxlength?: number
  size?: MentionsSize
  label?: string
  message?: string
  error?: boolean
  required?: boolean
}
