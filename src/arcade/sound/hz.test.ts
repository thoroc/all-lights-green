import { describe, expect, it } from 'bun:test'
import { hz } from './hz'

describe('hz', () => {
  it('turns a MIDI note into its frequency, A4 (69) at 440', () => {
    expect([hz(69), hz(81), hz(57)]).toEqual([440, 880, 220])
  })
})
