import { describe, expect, it } from 'bun:test'
import { floorProgress } from './floor-progress'

describe('floorProgress', () => {
  const stations = [
    { id: 'prompt', name: 'The terminal', lesson: 'Say what done looks like' },
    { id: 'clear', name: 'The kettle', lesson: 'Clear it and start fresh' },
    { id: 'plan', name: 'The whiteboard', lesson: 'Plan before it edits' },
  ]

  it('reads nothing saved as not started', () =>
    expect(floorProgress(null, stations)).toEqual({ done: [], of: 3, score: 0, started: false }))
  it('counts the stations with a score, and adds the scores and the bonus', () =>
    expect(floorProgress({ done: { prompt: 90, plan: 70 }, bonus: 5 }, stations)).toEqual({
      done: ['prompt', 'plan'],
      of: 3,
      score: 165,
      started: true,
    }))
  it('counts a station scored 0 as done', () =>
    expect(floorProgress({ done: { clear: 0 } }, stations).done).toEqual(['clear']))
  it('ignores ids that are not stations of this floor', () =>
    expect(floorProgress({ done: { elsewhere: 50 } }, stations).done).toEqual([]))
  it('treats a done field that is not an object as empty', () =>
    expect(floorProgress({ done: 'broken', bonus: 'x' }, stations)).toEqual({
      done: [],
      of: 3,
      score: 0,
      started: true,
    }))
})
