import { describe, expect, it } from 'bun:test'
import { Window } from 'happy-dom'
import { fakeClock, seededRandom } from '../fakes'
import { installTime } from './install-time'

const epoch = Date.UTC(2026, 11, 1, 10, 0, 0)

describe('installTime', () => {
  it('replaces Math.random with the seeded source', () => {
    const win: any = new Window()
    installTime(win, fakeClock(), seededRandom(5), epoch)
    const expected = seededRandom(5)
    expect([win.Math.random(), win.Math.random()]).toEqual([expected(), expected()])
  })
  it('makes the date follow the clock from the epoch, and keeps explicit dates', () => {
    const win: any = new Window()
    const clock = fakeClock()
    installTime(win, clock, seededRandom(1), epoch)
    clock.advance(1000)
    expect(new win.Date().getTime()).toBe(epoch + 1000)
    expect(win.Date.now()).toBe(epoch + 1000)
    expect(new win.Date(0).getTime()).toBe(0)
    expect(win.performance.now()).toBe(1000)
  })
  it('leaves the performance object happy-dom shares with the test runner alone', () => {
    const win: any = new Window()
    const shared = globalThis.performance.now
    installTime(win, fakeClock(), seededRandom(1), epoch)
    expect(globalThis.performance.now).toBe(shared)
    expect(win.performance.timeOrigin).toBe(epoch)
  })
  it('routes timers and animation frames through the clock', () => {
    const win: any = new Window()
    const clock = fakeClock(16)
    installTime(win, clock, seededRandom(1), epoch)
    const seen: string[] = []
    win.setTimeout(() => seen.push('timeout'), 10)
    const every = win.setInterval(() => seen.push('interval'), 20)
    const never = win.setTimeout(() => seen.push('never'), 30)
    win.clearTimeout(never)
    win.requestAnimationFrame(() => seen.push('frame'))
    win.cancelAnimationFrame(0)
    clock.advance(20)
    win.clearInterval(every)
    clock.advance(100)
    expect(seen).toEqual(['timeout', 'frame', 'interval'])
  })
})
