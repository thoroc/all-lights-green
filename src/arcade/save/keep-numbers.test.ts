import { describe, expect, it } from 'bun:test'
import { keepNumbers } from './keep-numbers'

describe('keepNumbers', () => {
  it('keeps the entries of a map whose values are numbers, in order, and drops the rest', () => {
    expect(keepNumbers({ a: 90, b: '3', c: null, d: Infinity, e: 0, f: { g: 1 } })).toEqual({ a: 90, e: 0 })
  })
  it('gives nothing for a value that is not a map', () => {
    expect([keepNumbers([1]), keepNumbers(null), keepNumbers(3), keepNumbers('map'), keepNumbers(undefined)]).toEqual([
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
    ])
  })
})
