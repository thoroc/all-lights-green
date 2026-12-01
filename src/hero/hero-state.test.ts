import { describe, expect, it } from 'bun:test'
import { heroState } from './hero-state'

describe('heroState', () => {
  const floor = (done: number, of: number, started = true) => ({
    done: Array.from({ length: done }, (_, i) => `s${i}`),
    of,
    score: 0,
    started,
  })

  it('starts a new visitor in the basement', () =>
    expect(heroState(floor(0, 10, false), floor(0, 7, false))).toEqual({
      label: 'PRESS START',
      href: 'basement-bootcamp.html',
      note: 'Start in the basement. Every light you turn green teaches one habit.',
    }))
  it('carries on in the basement, counting the lights left', () =>
    expect(heroState(floor(5, 10), floor(0, 7, false))).toEqual({
      label: 'CONTINUE',
      href: 'basement-bootcamp.html',
      note: '5 basement lights to go before the lift opens.',
    }))
  it('says light, not lights, for the last one', () =>
    expect(heroState(floor(9, 10), floor(0, 7, false)).note).toBe('1 basement light to go before the lift opens.'))
  it('takes the lift once the basement is complete', () =>
    expect(heroState(floor(10, 10), floor(2, 7))).toEqual({
      label: 'TAKE THE LIFT',
      href: 'ground-control.html',
      note: 'The basement is all green. Ground Control is waiting upstairs.',
    }))
  it('offers to play again when everything is green', () =>
    expect(heroState(floor(10, 10), floor(7, 7))).toEqual({
      label: 'PLAY AGAIN',
      href: 'basement-bootcamp.html',
      note: 'All seventeen lights green. Pip is quietly proud of you.',
    }))
})
