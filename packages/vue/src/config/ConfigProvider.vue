<script setup lang="ts">
import type { ComponentConfig, ComponentDefaults, ComponentName, ControlSize, Density, LocaleInput, ResolvedAppConfig } from './types'
import { computed, inject, provide } from 'vue'
import { APP_CONFIG } from './context'
import { resolveLocale } from './locale'
import { enUS } from './locales/en-US'

const {
  size,
  density,
  locale,
  components,
} = defineProps<{
  size?: ControlSize
  density?: Density
  locale?: LocaleInput
  components?: ComponentConfig
}>()

const parent = inject(APP_CONFIG, null)

const resolvedConfig = computed<ResolvedAppConfig>(() => ({
  size: size ?? parent?.value.size,
  density: density ?? parent?.value.density,
  locale: locale === undefined
    ? parent?.value.locale ?? enUS
    : resolveLocale(locale),
  components: mergeComponents(parent?.value.components, components),
}))

provide(APP_CONFIG, resolvedConfig)

function mergeComponents(
  parentConfig?: ComponentConfig,
  childConfig?: ComponentConfig,
): ComponentConfig | undefined {
  if (!parentConfig && !childConfig)
    return undefined

  const result: ComponentConfig = { ...parentConfig }

  for (const [name, defaults] of Object.entries(childConfig ?? {}) as [ComponentName, ComponentDefaults][]) {
    result[name] = {
      ...parentConfig?.[name],
      ...defaults,
    }
  }

  return result
}
</script>

<template>
  <slot />
</template>
