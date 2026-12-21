import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')

for (const pkg of ['vue', 'pro']) {
  const dir = resolve(root, `packages/${pkg}/dist`)
  await mkdir(dir, { recursive: true })
  await writeFile(
    resolve(dir, 'index.d.ts'),
    `/// <reference path="../src/shims-vue.d.ts" />\nexport * from '../src/index'\n`,
  )
}
