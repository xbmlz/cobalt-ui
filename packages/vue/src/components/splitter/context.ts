import type { ComputedRef, InjectionKey } from 'vue'

export interface SplitterContext {
  sizes: ComputedRef<number[]>
}

export const SPLITTER_KEY: InjectionKey<SplitterContext> = Symbol('splitter')
