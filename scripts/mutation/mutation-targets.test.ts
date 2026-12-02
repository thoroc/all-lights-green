import { describe, expect, it } from 'bun:test'
import { mutationTargets } from './mutation-targets'

describe('mutationTargets', () => {
  it('mutates the changed source modules that have a test beside them, and runs those tests', () => {
    const tested = new Set(['src/arcade/score/rank.test.ts', 'scripts/build/bundle.test.ts'])
    const changed = [
      'src/arcade/score/rank.ts',
      'src/arcade/score/rank.test.ts',
      'src/arcade/score/index.ts',
      'src/games/ground-control/main.ts',
      'src/games/ground-control/data/stations.ts',
      'scripts/build/bundle.ts',
      'fixtures/games/test-game.ts',
      'README.md',
    ]
    expect(mutationTargets(changed, path => tested.has(path))).toEqual({
      mutate: ['src/arcade/score/rank.ts', 'scripts/build/bundle.ts'],
      tests: ['src/arcade/score/rank.test.ts', 'scripts/build/bundle.test.ts'],
    })
  })
  it('has nothing to mutate when no tested source module changed', () => {
    expect(mutationTargets(['README.md', 'src/arcade/index.ts'], () => true)).toEqual({ mutate: [], tests: [] })
  })
})
