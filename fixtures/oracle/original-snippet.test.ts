import { describe, expect, it } from 'bun:test'
import { originalSnippet } from './original-snippet'

describe('originalSnippet', () => {
  it("cuts the original's code from one marker up to the next", () => {
    expect(originalSnippet('basement-bootcamp.html', 'function rank(', 'var AC')).toBe(
      "function rank(sc) { return sc >= 90 ? 'A' : sc >= 60 ? 'B' : 'C'; }\n\n/* ---------- sound ---------- */\n",
    )
  })
  it('throws, naming the marker, when either is missing or they are out of order', () => {
    expect(() => originalSnippet('basement-bootcamp.html', 'no such start', 'var AC')).toThrow('no such start')
    expect(() => originalSnippet('basement-bootcamp.html', 'function rank(', 'no such end')).toThrow('no such end')
    expect(() => originalSnippet('basement-bootcamp.html', 'var AC', 'function rank(')).toThrow('function rank(')
  })
})
