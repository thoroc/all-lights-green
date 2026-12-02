import type { Host } from './host'

// The window's own timers, frames and clocks, as a host port.
export const browserHost = (win: Window): Host => ({
  setTimeout: (run, ms) => win.setTimeout(run, ms),
  clearTimeout: id => win.clearTimeout(id),
  setInterval: (run, ms) => win.setInterval(run, ms),
  requestFrame: run => win.requestAnimationFrame(run),
  now: () => win.performance.now(),
  dateNow: () => (win as unknown as typeof globalThis).Date.now(),
  audio: () => {
    const sound = win as unknown as {
      AudioContext?: new () => AudioContext
      webkitAudioContext?: new () => AudioContext
    }
    const Make = sound.AudioContext ?? sound.webkitAudioContext
    if (!Make) throw new Error('this browser has no audio')
    return new Make()
  },
  random: () => (win as unknown as typeof globalThis).Math.random(),
})
