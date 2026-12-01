import { describe, expect, it } from 'bun:test'
import { startDemo } from './start-demo'

describe('startDemo', () => {
  it('turns the lights green one tick at a time, then resets them', () => {
    const cells = [0, 1, 2].map(() => document.createElement('i'))
    let tick = () => {}
    let cancelled = false
    const stop = startDemo(cells, (next, ms) => {
      expect(ms).toBe(260)
      tick = next
      return () => {
        cancelled = true
      }
    })
    const lit = () => cells.filter(cell => cell.classList.contains('on')).length
    tick()
    tick()
    expect(lit()).toBe(2)
    tick()
    expect(lit()).toBe(3)
    for (let i = 0; i < 5; i++) tick()
    expect(lit()).toBe(0)
    stop()
    expect(cancelled).toBe(true)
  })
})
