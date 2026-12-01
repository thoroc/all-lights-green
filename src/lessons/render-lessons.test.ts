import { describe, expect, it } from 'bun:test'
import { renderLessons } from './render-lessons'

describe('renderLessons', () => {
  const stations = [
    { id: 'prompt', name: 'The terminal', lesson: 'Say what done looks like' },
    { id: 'clear', name: 'The kettle', lesson: 'Clear it and start fresh' },
  ]

  it('lists each lesson with its station, green where beaten', () => {
    const list = document.createElement('ol')
    renderLessons(list, stations, { done: ['clear'], of: 2, score: 80, started: true })
    expect([...list.children].map(item => [item.textContent, item.getAttribute('data-done')])).toEqual([
      ['Say what done looks likeThe terminal', 'false'],
      ['Clear it and start freshThe kettle', 'true'],
    ])
  })
})
