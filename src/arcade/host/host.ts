// What the games need from the browser's clock: timers, animation frames, the page's time (performance.now) and the
// wall clock (Date.now). Each is reached through the window at call time, so the replay's fakes are the ones used.
export type Host = {
  setTimeout: (run: () => void, ms: number) => number
  clearTimeout: (id: number) => void
  setInterval: (run: () => void, ms: number) => number
  requestFrame: (run: (ts: number) => void) => number
  now: () => number
  dateNow: () => number
  audio: () => AudioContext
  random: () => number
}
