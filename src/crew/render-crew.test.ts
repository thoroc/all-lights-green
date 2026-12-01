import { describe, expect, it } from 'bun:test'
import { renderCrew } from './render-crew'

describe('renderCrew', () => {
  it('draws a card per member with name, role and floor', () => {
    const box = document.createElement('div')
    renderCrew(box, [
      { name: 'Pip', role: 'your coding agent', floor: 'Both floors', colour: '#62e0e6', agent: true },
      { name: 'Agnes', role: 'on call since forever', floor: 'Basement', colour: '#5cc070', agent: false },
    ])
    expect([...box.children].map(card => card.textContent)).toEqual([
      'PPipyour coding agentBoth floors',
      'AAgneson call since foreverBasement',
    ])
  })
  it('replaces what was there', () => {
    const box = document.createElement('div')
    const one = [{ name: 'Pip', role: 'agent', floor: 'Both', colour: '#62e0e6', agent: true }]
    renderCrew(box, one)
    renderCrew(box, one)
    expect(box.children).toHaveLength(1)
  })
})
