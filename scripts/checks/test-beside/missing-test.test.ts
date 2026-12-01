import { describe, expect, it } from 'bun:test'
import { missingTest } from './missing-test'

describe('missingTest', () => {
  const withTests = new Set(['src/hero/hero-state.test.ts'])
  const exists = (path: string) => withTests.has(path)
  const oneFunction = { exported: ['heroState'], local: [], calls: 0, reExportsOnly: false }

  it('passes a function module with its test beside it', () =>
    expect(missingTest('src/hero/hero-state.ts', 'module', oneFunction, exists)).toEqual([]))
  it('fails a function module without a test', () =>
    expect(
      missingTest('src/hero/render-hero.ts', 'module', { ...oneFunction, exported: ['renderHero'] }, exists),
    ).toEqual(['no test beside it (render-hero.test.ts)']))
  it('ignores a data module', () =>
    expect(missingTest('src/stations/basement.ts', 'module', { ...oneFunction, exported: [] }, exists)).toEqual([]))
  it('ignores other kinds', () => expect(missingTest('src/hero/index.ts', 'barrel', oneFunction, exists)).toEqual([]))
})
