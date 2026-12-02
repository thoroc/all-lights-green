import type { Host } from './host'

// The window's own timers, frames, clocks, sound and random numbers, as a host port; a file is saved as a Blob behind a
// link with the file's name; a body is posted with fetch, as JSON, kept alive if the page closes, and a failure to
// reach the address counts as not taken.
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
  download: (name, data) => {
    const page = win as unknown as typeof globalThis
    const link = win.document.createElement('a')
    link.href = page.URL.createObjectURL(new page.Blob([data as BlobPart]))
    link.download = name
    link.click()
    page.URL.revokeObjectURL(link.href)
  },
  post: async (url, body) => {
    try {
      const init = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }
      return (await (win as unknown as typeof globalThis).fetch(url, init)).ok
    } catch {
      return false
    }
  },
})
