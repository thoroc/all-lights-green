import { describe, expect, it } from 'bun:test'
import { renderHero } from './render-hero'

describe('renderHero', () => {
  it('writes the label, the link and the note', () => {
    document.body.innerHTML = '<a id="hero-go"><span id="hero-label"></span></a><p id="hero-note"></p>'
    renderHero(document, { label: 'CONTINUE', href: 'basement-bootcamp.html', note: 'Two to go.' })
    expect(document.getElementById('hero-label')?.textContent).toBe('CONTINUE')
    expect(document.getElementById('hero-go')?.getAttribute('href')).toBe('basement-bootcamp.html')
    expect(document.getElementById('hero-note')?.textContent).toBe('Two to go.')
  })
})
