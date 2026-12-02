import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { endIntro } from './end-intro'

describe('endIntro', () => {
  it('takes the player from the intro into the room, saves, redraws and has Pip say hello', () => {
    const { game, stored } = testGame({ save: { screen: 'intro', done: {}, q: {}, met: {}, hi: 0 } })
    game.save.screen = 'intro'
    endIntro(game)
    expect(game.save.screen).toBe('room')
    expect(game.room.near).toBe(-2)
    expect(JSON.parse(stored()).screen).toBe('room')
    expect(document.getElementById('pad')?.hidden).toBe(false)
    expect(document.getElementById('sub')?.textContent?.startsWith('PIP')).toBe(true)
  })
  it('does nothing away from the intro', () => {
    const { game, stored } = testGame({ save: { screen: 'title', done: {}, q: {}, met: {} } })
    endIntro(game)
    expect(game.save.screen).toBe('title')
    expect(stored()).toBe(JSON.stringify({ screen: 'title', done: {}, q: {}, met: {} }))
  })
})
