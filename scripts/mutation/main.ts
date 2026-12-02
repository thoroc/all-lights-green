import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { mutationTargets, strykerConfig } from '.'

// `bun scripts/mutation/main.ts <base>` mutation-tests what changed since base (origin/main by default): the changed
// modules with a test beside them, killed by those tests. Nothing to mutate is a pass.
const base = process.argv[2] ?? 'origin/main'
const changed = Bun.spawnSync(['git', 'diff', '--name-only', '--diff-filter=AMR', `${base}...HEAD`]).stdout.toString()
const targets = mutationTargets(changed.split('\n').filter(Boolean), existsSync)
if (!targets.mutate.length) process.stdout.write(`No tested source module changed since ${base}: nothing to mutate.\n`)
else {
  mkdirSync('.stryker-tmp', { recursive: true })
  writeFileSync('.stryker-tmp/stryker.config.json', JSON.stringify(strykerConfig(targets), null, 2))
  process.stdout.write(`Mutating ${targets.mutate.length} module(s): ${targets.mutate.join(', ')}\n`)
  const run = Bun.spawnSync(['bunx', 'stryker', 'run', '.stryker-tmp/stryker.config.json'], {
    stdout: 'inherit',
    stderr: 'inherit',
  })
  process.exitCode = run.exitCode
}
