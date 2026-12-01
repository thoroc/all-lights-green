import { When } from '@cucumber/cucumber'
import { mountPage } from '../../fixtures'
import { renderPage } from '../../src/page'

When('Ground Control sends me back to the landing page', () => {
  mountPage(document)
  renderPage({
    root: document,
    storage: localStorage,
    search: '?locked=1',
    schedule: () => () => {},
    reducedMotion: true,
  })
})
