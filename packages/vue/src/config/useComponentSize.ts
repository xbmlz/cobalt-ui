import type { ComputedRef, MaybeRef } from 'vue'
import type { ComponentName, ComponentSize, Density, DensityInput, SizeInput } from './types'
import { computed, inject, unref } from 'vue'
import { APP_CONFIG } from './context'
import { resolveComponentDensity, resolveComponentSize } from './size'

export interface UseComponentSizeOptions {
  local?: MaybeRef<SizeInput | undefined>
  context?: MaybeRef<SizeInput | undefined>
  fallback?: ComponentSize
  supported?: readonly ComponentSize[]
  allowGlobal?: boolean
}

export function useComponentSize(
  component: ComponentName,
  options: UseComponentSizeOptions = {},
): ComputedRef<ComponentSize> {
  const config = inject(APP_CONFIG, null)

  return computed(() => resolveComponentSize({
    component,
    local: unref(options.local),
    context: unref(options.context),
    config: config?.value,
    fallback: options.fallback,
    supported: options.supported,
    allowGlobal: options.allowGlobal,
  }))
}

export interface UseComponentDensityOptions {
  local?: MaybeRef<DensityInput | undefined>
  context?: MaybeRef<DensityInput | undefined>
  fallback?: Density
  allowGlobal?: boolean
}

export function useComponentDensity(
  component: ComponentName,
  options: UseComponentDensityOptions = {},
): ComputedRef<Density> {
  const config = inject(APP_CONFIG, null)

  return computed(() => resolveComponentDensity({
    component,
    local: unref(options.local),
    context: unref(options.context),
    config: config?.value,
    fallback: options.fallback,
    allowGlobal: options.allowGlobal,
  }))
}
