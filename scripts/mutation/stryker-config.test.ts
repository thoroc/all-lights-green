import { describe, expect, it } from 'bun:test'
import { strykerConfig } from './stryker-config'

describe('strykerConfig', () => {
  it('mutates the targets and kills them with the tests beside them, through bun, without the coverage gate', () => {
    const config = strykerConfig({ mutate: ['src/a.ts', 'src/b.ts'], tests: ['src/a.test.ts', 'src/b.test.ts'] })
    expect(config).toEqual({
      testRunner: 'command',
      commandRunner: { command: 'bun test --config=stryker.bunfig.toml ./src/a.test.ts ./src/b.test.ts' },
      mutate: ['src/a.ts', 'src/b.ts'],
      tsconfigFile: 'stryker-reads-no-tsconfig.json',
      thresholds: { high: 100, low: 90, break: 80 },
      reporters: ['clear-text', 'progress'],
      tempDirName: '.stryker-tmp',
      cleanTempDir: 'always',
    })
  })
})
