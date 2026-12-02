// What the games need from the browser's clock: timers, animation frames, the page's time (performance.now), the
// wall clock (Date.now), sound, random numbers, saving a file, and posting a body to an address (true when the address took it). Each is reached through the window at call time, so the replay's fakes are the ones used.
export type Host = {
  setTimeout: (run: () => void, ms: number) => number
  clearTimeout: (id: number) => void
  setInterval: (run: () => void, ms: number) => number
  requestFrame: (run: (ts: number) => void) => number
  now: () => number
  dateNow: () => number
  audio: () => AudioContext
  random: () => number
  download: (name: string, data: Uint8Array | string) => void
  post: (url: string, body: string) => Promise<boolean>
}
