import { describe, expect, it } from 'bun:test'
import { renderStat } from './render-stat'

describe('renderStat', () => {
  const box = () => document.createElement('p')

  it('says not started when there is no save', () => {
    const stat = box()
    renderStat(stat, { done: [], of: 10, score: 0, started: false }, 'basement complete')
    expect(stat.textContent).toBe('Not started yet.')
  })
  it('counts the lights and the score', () => {
    const stat = box()
    renderStat(stat, { done: ['a', 'b'], of: 10, score: 170, started: true }, 'basement complete')
    expect(stat.textContent).toBe('Lights green: 2 of 10 · score 170')
  })
  it('adds the done text when the floor is complete', () => {
    const stat = box()
    renderStat(stat, { done: ['a'], of: 1, score: 90, started: true }, 'basement complete')
    expect(stat.textContent).toBe('Lights green: 1 of 1 · score 90 · basement complete')
  })
})
