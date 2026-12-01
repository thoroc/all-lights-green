import { When } from '@cucumber/cucumber'
import { mountPage } from '../../fixtures'
import { renderPage } from '../../src/page'

When('I open the landing page', () => {
  mountPage(document)
  renderPage({ root: document, storage: localStorage, search: '', schedule: () => () => {}, reducedMotion: true })
})
