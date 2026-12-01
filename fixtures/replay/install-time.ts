import type { FakeClock } from '../fakes'

// Puts a page's sense of time under the fake clock: Math.random, Date, performance.now, timers and animation frames.
// A date made without arguments is the epoch plus the clock's time; a date made from a value is left alone.
export const installTime = (win: any, clock: FakeClock, random: () => number, epoch: number): void => {
  win.Math.random = random
  const RealDate = win.Date
  win.Date = class extends RealDate {
    constructor(...args: unknown[]) {
      super(...((args.length ? args : [epoch + clock.now()]) as []))
    }
    static now(): number {
      return epoch + clock.now()
    }
  }
  win.performance.now = clock.now
  win.requestAnimationFrame = clock.requestFrame
  win.cancelAnimationFrame = () => undefined
  win.setTimeout = clock.setTimeout
  win.setInterval = clock.setInterval
  win.clearTimeout = clock.clear
  win.clearInterval = clock.clear
}
