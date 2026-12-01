import { describe, expect, it } from 'bun:test'
import { renderBasement } from './render-basement'

describe('renderBasement', () => {
  const mount = () => {
    document.body.innerHTML = '<div id="l-basement"></div><p id="s-basement"></p><a id="g-basement"></a>'
  }
  const button = () => document.getElementById('g-basement')?.textContent

  it('invites a new visitor in', () => {
    mount()
    renderBasement(document, { done: [], of: 10, score: 0, started: false })
    expect([button(), document.getElementById('l-basement')?.children.length]).toEqual(['ENTER THE BASEMENT', 10])
  })
  it('carries on downstairs part way', () => {
    mount()
    renderBasement(document, { done: ['a'], of: 10, score: 90, started: true })
    expect(button()).toBe('CARRY ON DOWNSTAIRS')
  })
  it('offers a revisit once complete', () => {
    mount()
    renderBasement(document, { done: ['a'], of: 1, score: 90, started: true })
    expect(button()).toBe('REVISIT THE BASEMENT')
  })
})
