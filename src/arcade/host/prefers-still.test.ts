import { describe, expect, it } from 'bun:test'
import { prefersStill } from './prefers-still'

describe('prefersStill', () => {
  it('asks the browser whether the player wants reduced motion, as the originals do', () => {
    const asking = (matches: boolean) =>
      ({
        matchMedia: (query: string) => ({ matches: matches && query === '(prefers-reduced-motion: reduce)' }),
      }) as unknown as Window
    expect(prefersStill(asking(true))).toBe(true)
    expect(prefersStill(asking(false))).toBe(false)
    expect(prefersStill({} as Window)).toBe(false)
  })
})
