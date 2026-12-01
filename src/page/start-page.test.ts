import { describe, expect, it } from 'bun:test'
import { mountPage, seedFloor } from '../../fixtures'
import { startPage } from './start-page'

describe('startPage', () => {
  it('draws the page, and draws it again when the saves change', () => {
    mountPage(document)
    startPage(window)
    expect(document.getElementById('hero-label')?.textContent).toBe('PRESS START')
    seedFloor(localStorage, 'basement-bootcamp-v3', ['prompt'], 90)
    window.dispatchEvent(new Event('storage'))
    expect(document.getElementById('hero-label')?.textContent).toBe('CONTINUE')
  })
})
