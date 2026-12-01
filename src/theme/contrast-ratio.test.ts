import { describe, expect, it } from 'bun:test'
import { contrastRatio } from './contrast-ratio'

describe('contrastRatio', () => {
  it('gives 21 for black on white', () => expect(contrastRatio('#000000', '#ffffff')).toBe(21))
  it('gives 1 for a colour on itself', () => expect(contrastRatio('#62e0e6', '#62e0e6')).toBe(1))
  it('does not depend on the order', () =>
    expect(contrastRatio('#17122b', '#f6eedc')).toBe(contrastRatio('#f6eedc', '#17122b')))
})
