import { describe, expect, it } from 'bun:test'
import { mountPage, seedFloor } from '../../fixtures'
import { renderPage } from './render-page'

describe('renderPage', () => {
  const never = () => () => {}

  it('renders a new visitor: start, the lift locked, every lesson red', () => {
    mountPage(document)
    renderPage({ root: document, storage: localStorage, search: '', schedule: never, reducedMotion: true })
    expect(document.getElementById('hero-label')?.textContent).toBe('PRESS START')
    expect(document.getElementById('shaft-sign')?.textContent).toBe('LIFT LOCKED · 10 LEFT')
    expect(document.querySelectorAll('#learn-basement li[data-done="true"]')).toHaveLength(0)
    expect(document.querySelectorAll('#crew-list > div')).toHaveLength(10)
  })
  it('renders a finished basement: the lift open and ten lessons green', () => {
    mountPage(document)
    seedFloor(
      localStorage,
      'basement-bootcamp-v3',
      ['prompt', 'clear', 'plan', 'spec', 'allow', 'data', 'trap', 'label', 'reply', 'merge'],
      90,
    )
    renderPage({ root: document, storage: localStorage, search: '', schedule: never, reducedMotion: true })
    expect(document.getElementById('hero-label')?.textContent).toBe('TAKE THE LIFT')
    expect(document.querySelectorAll('#learn-basement li[data-done="true"]')).toHaveLength(10)
  })
  it('runs the light demo for a new visitor, and not when motion is reduced', () => {
    mountPage(document)
    let started = 0
    const counting = () => {
      started += 1
      return () => {}
    }
    renderPage({ root: document, storage: localStorage, search: '', schedule: counting, reducedMotion: false })
    renderPage({ root: document, storage: localStorage, search: '', schedule: counting, reducedMotion: true })
    expect(started).toBe(1)
  })
  it('shows the locked notice after a redirect', () => {
    mountPage(document)
    renderPage({ root: document, storage: localStorage, search: '?locked=1', schedule: never, reducedMotion: true })
    expect(document.getElementById('flash')?.hidden).toBe(false)
  })
  it('gives a stop that does nothing when no demo runs', () => {
    mountPage(document)
    seedFloor(localStorage, 'basement-bootcamp-v3', ['prompt'], 90)
    const stop = renderPage({
      root: document,
      storage: localStorage,
      search: '',
      schedule: never,
      reducedMotion: false,
    })
    expect(stop()).toBeUndefined()
  })
})
