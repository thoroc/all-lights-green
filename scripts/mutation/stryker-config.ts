import type { MutationTargets } from './mutation-targets'

// Stryker's config for a set of targets: the command runner, running only the tests beside the mutated modules through
// bun, with a bunfig that leaves out the coverage gate (a subset of the tests cannot meet it). TypeScript 7's package
// cannot parse a tsconfig the way Stryker asks it to, so Stryker is pointed at a file that does not exist; with no
// TypeScript checker (decision, 02-12-2026), nothing else needs it. Below 80% killed, the run fails.
export const strykerConfig = ({ mutate, tests }: MutationTargets): Record<string, unknown> => ({
  testRunner: 'command',
  commandRunner: { command: `bun test --config=stryker.bunfig.toml ${tests.map(path => `./${path}`).join(' ')}` },
  mutate,
  tsconfigFile: 'stryker-reads-no-tsconfig.json',
  thresholds: { high: 100, low: 90, break: 80 },
  reporters: ['clear-text', 'progress'],
  tempDirName: '.stryker-tmp',
  cleanTempDir: 'always',
})
