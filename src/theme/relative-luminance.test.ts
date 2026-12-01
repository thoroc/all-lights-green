import { describe, expect, it } from 'bun:test'
import { relativeLuminance } from './relative-luminance'

describe('relativeLuminance', () => {
  it('is 0 for black', () => expect(relativeLuminance('#000000')).toBe(0))
  it('is 1 for white', () => expect(relativeLuminance('#ffffff')).toBe(1))
  it('weights green above red above blue', () => {
    expect(relativeLuminance('#00ff00')).toBeGreaterThan(relativeLuminance('#ff0000'))
    expect(relativeLuminance('#ff0000')).toBeGreaterThan(relativeLuminance('#0000ff'))
  })
})
