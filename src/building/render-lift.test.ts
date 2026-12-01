import { describe, expect, it } from 'bun:test'
import { renderLift } from './render-lift'

describe('renderLift', () => {
  const mount = () => {
    document.body.innerHTML = '<div id="shaft-sign"></div><span id="car-lamp"></span>'
  }

  it('shows the lift locked with the lights left', () => {
    mount()
    renderLift(document, { done: ['a', 'b', 'c'], of: 10, score: 0, started: true })
    expect(document.getElementById('shaft-sign')?.textContent).toBe('LIFT LOCKED · 7 LEFT')
    expect(document.getElementById('car-lamp')?.className).toContain('bg-alarm')
  })
  it('shows the lift open once the basement is complete', () => {
    mount()
    renderLift(document, { done: ['a'], of: 1, score: 0, started: true })
    expect(document.getElementById('shaft-sign')?.textContent).toBe('LIFT OPEN')
    expect(document.getElementById('car-lamp')?.className).toContain('bg-good')
  })
})
