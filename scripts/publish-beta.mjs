import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'

const root = resolve(import.meta.dirname, '..')
const version = process.argv[2] ?? '0.1.0-beta.0'
const names = ['tokens', 'vue', 'pro']

for (const name of names) {
  const manifest = JSON.parse(
    readFileSync(resolve(root, 'packages', name, 'package.json'), 'utf8'),
  )
  if (manifest.version !== version)
    throw new Error(`@universe-ui/${name} is ${manifest.version}, expected ${version}`)
}

for (const name of names) {
  process.stdout.write(`\nPublishing @universe-ui/${name}@${version} (beta)...\n`)
  execFileSync(
    'pnpm',
    [
      'publish',
      '--tag',
      'beta',
      '--access',
      'public',
      '--no-git-checks',
    ],
    {
      cwd: resolve(root, 'packages', name),
      stdio: 'inherit',
      shell: process.platform === 'win32',
    },
  )
}
