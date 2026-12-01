import { describe, expect, it } from 'bun:test'
import { isComplete } from './is-complete'

describe('isComplete', () => {
  it('is true when every station is done', () =>
    expect(isComplete({ done: ['a', 'b'], of: 2, score: 0, started: true })).toBe(true))
  it('is false with a station left', () =>
    expect(isComplete({ done: ['a'], of: 2, score: 0, started: true })).toBe(false))
})
