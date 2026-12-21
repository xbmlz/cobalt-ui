import type { TypographyBaseProps, TypographyEllipsis } from './types'
import { onBeforeUnmount, ref } from 'vue'

export function typographyClassList(props: TypographyBaseProps): (string | Record<string, boolean>)[] {
  return [
    'ud-typography',
    props.type
      ? `ud-typography--${props.type}`
      : '',
    {
      'ud-typography--disabled': Boolean(props.disabled),
      'ud-typography--strong': Boolean(props.strong),
      'ud-typography--italic': Boolean(props.italic),
      'ud-typography--underline': Boolean(props.underline),
      'ud-typography--delete': Boolean(props.delete),
      'ud-typography--code': Boolean(props.code),
      'ud-typography--mark': Boolean(props.mark),
      'ud-typography--keyboard': Boolean(props.keyboard),
    },
  ]
}

export function ellipsisRows(ellipsis: TypographyEllipsis | undefined): number {
  if (typeof ellipsis === 'object')
    return ellipsis.rows ?? 1
  return ellipsis ? 1 : 0
}

export function useTypographyCopy() {
  const copied = ref(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  async function copy(text: string) {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText)
      return
    try {
      await navigator.clipboard.writeText(text)
      copied.value = true
      if (timer)
        clearTimeout(timer)
      timer = setTimeout(() => {
        copied.value = false
      }, 1500)
    }
    catch {
      copied.value = false
    }
  }

  onBeforeUnmount(() => {
    if (timer)
      clearTimeout(timer)
  })

  return {
    copied,
    copy,
  }
}
