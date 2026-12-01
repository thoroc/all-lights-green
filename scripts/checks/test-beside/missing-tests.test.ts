import { describe, expect, it } from 'bun:test'
import { missingTests } from './missing-tests'

describe('missingTests', () => {
  it('names each function module without a test beside it', () => {
    const tested = new Set(['src/hero/hero-state.test.ts'])
    expect(missingTests(['src/hero/hero-state.ts', 'src/hero/render-hero.ts'], path => tested.has(path))).toEqual([
      'src/hero/render-hero.ts: no test beside it (render-hero.test.ts)',
    ])
  })
})
