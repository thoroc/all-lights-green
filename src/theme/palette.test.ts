import { describe, expect, it } from 'bun:test'
import { contrastRatio } from './contrast-ratio'
import { PALETTE, TEXT_PAIRS } from './palette'

describe('the palette meets WCAG AA', () => {
  it.each(TEXT_PAIRS)('%s on %s reaches %d:1', (text, background, minimum) =>
    expect(contrastRatio(PALETTE[text], PALETTE[background])).toBeGreaterThanOrEqual(minimum),
  )
})
