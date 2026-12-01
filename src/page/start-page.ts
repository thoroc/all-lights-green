import { browserContext } from './browser-context'
import { renderPage } from './render-page'

// Draws the page, then again whenever the saves change in another tab or the player comes back from a game.
export const startPage = (win: Window): void => {
  let stop = renderPage(browserContext(win))
  for (const event of ['storage', 'pageshow']) {
    win.addEventListener(event, () => {
      stop()
      stop = renderPage(browserContext(win))
    })
  }
  if (win.location.search.includes('locked=1'))
    win.document.getElementById('building')?.scrollIntoView({ block: 'start' })
}
