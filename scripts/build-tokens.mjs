import { execFileSync } from 'node:child_process'
import { rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import process from 'node:process'

const root = resolve(import.meta.dirname, '..')
const tsc = resolve(root, 'node_modules/typescript/bin/tsc')

await rm(resolve(root, 'packages/tokens/dist'), { recursive: true, force: true })
execFileSync(process.execPath, [
  tsc,
  'packages/tokens/src/tokens.ts',
  '--outDir',
  'packages/tokens/dist',
  '--declaration',
  '--module',
  'ESNext',
  '--target',
  'ES2022',
  '--moduleResolution',
  'bundler',
  '--skipLibCheck',
], { cwd: root, stdio: 'inherit' })
