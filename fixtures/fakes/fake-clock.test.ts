import { describe, expect, it } from 'bun:test'
import { fakeClock } from './fake-clock'

describe('fakeClock', () => {
  it('starts at zero and moves only when advanced', () => {
    const clock = fakeClock()
    expect(clock.now()).toBe(0)
    clock.advance(250)
    expect(clock.now()).toBe(250)
  })
  it('runs a timeout once, when its time comes', () => {
    const clock = fakeClock()
    const seen: number[] = []
    clock.setTimeout(() => seen.push(clock.now()), 100)
    clock.advance(99)
    expect(seen).toEqual([])
    clock.advance(300)
    expect(seen).toEqual([100])
  })
  it('runs an interval every period until cleared', () => {
    const clock = fakeClock()
    const seen: number[] = []
    const id = clock.setInterval(() => seen.push(clock.now()), 100)
    clock.advance(250)
    clock.clear(id)
    clock.advance(500)
    expect(seen).toEqual([100, 200])
  })
  it('treats a zero interval as one millisecond, so it cannot stall the clock', () => {
    const clock = fakeClock()
    let runs = 0
    clock.setInterval(() => runs++)
    clock.advance(3)
    expect(runs).toBe(3)
  })
  it('calls each requested frame once, on the next frame tick, with the time', () => {
    const clock = fakeClock(16)
    const seen: number[] = []
    clock.requestFrame(ts => seen.push(ts))
    clock.advance(40)
    expect(seen).toEqual([16])
  })
  it('lets a frame request the next one, as a game loop does', () => {
    const clock = fakeClock(16)
    const seen: number[] = []
    const loop = (ts: number) => (seen.push(ts), clock.requestFrame(loop))
    clock.requestFrame(loop)
    clock.advance(50)
    expect(seen).toEqual([16, 32, 48])
  })
  it('runs a frame due at the same moment as a timer, after the timer', () => {
    const clock = fakeClock(16)
    const seen: string[] = []
    clock.setTimeout(() => seen.push('timer'), 16)
    clock.requestFrame(() => seen.push('frame'))
    clock.advance(16)
    expect(seen).toEqual(['timer', 'frame'])
  })
  it('keeps frames on their beat while an interval shares it', () => {
    const clock = fakeClock(16)
    const seen: number[] = []
    const loop = (ts: number) => (seen.push(ts), clock.requestFrame(loop))
    clock.setInterval(() => undefined, 32)
    clock.requestFrame(loop)
    clock.advance(64)
    expect(seen).toEqual([16, 32, 48, 64])
  })
  it('runs timers due at the same moment in the order they were set', () => {
    const clock = fakeClock()
    const seen: string[] = []
    clock.setTimeout(() => seen.push('a'), 10)
    clock.setTimeout(() => seen.push('b'), 10)
    clock.advance(10)
    expect(seen).toEqual(['a', 'b'])
  })
  it('ignores clearing an id it does not know', () => {
    const clock = fakeClock()
    expect(() => clock.clear(99)).not.toThrow()
  })
})
