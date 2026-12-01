import type { PageContext } from './render-page'

// What the page reads from a real browser window.
export const browserContext = (win: Window): PageContext => ({
  root: win.document,
  storage: win.localStorage,
  search: win.location.search,
  schedule: (tick, ms) => {
    const id = win.setInterval(tick, ms)
    return () => win.clearInterval(id)
  },
  reducedMotion: win.matchMedia('(prefers-reduced-motion: reduce)').matches,
})
