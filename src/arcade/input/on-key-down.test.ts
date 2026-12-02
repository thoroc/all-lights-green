import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { onKeyDown } from './on-key-down'

describe('onKeyDown', () => {
  const pressed = (key: string, target: EventTarget = document.body) => {
    let prevented = false
    return {
      event: { key, target, preventDefault: () => (prevented = true) } as unknown as KeyboardEvent,
      prevented: () => prevented,
    }
  }
  it('starts the game from the title with Enter or Space on the page, and ends the intro with any key', () => {
    const { game } = testGame({ save: { screen: 'title', x: 62, done: {}, q: {}, met: {}, hi: 1 } })
    const enter = pressed('Enter')
    onKeyDown(game, enter.event)
    expect([game.save.screen, enter.prevented()]).toEqual(['intro', true])
    onKeyDown(game, pressed('x').event)
    expect(game.save.screen).toBe('room')
  })
  it('answers a sort card with the arrows in a station', () => {
    const { game } = testGame({ save: { screen: 'game', x: 150, done: {}, q: {}, met: { 0: 1 }, cur: 1 } })
    game.save.screen = 'game'
    game.save.cur = 1
    game.actions.play.retry()
    game.actions.play.begin()
    const wrong = 1 - (game.round?.cards[0]?.[1] ?? 0)
    onKeyDown(game, pressed(wrong ? 'ArrowRight' : 'ArrowLeft').event)
    expect(game.round?.coffee).toBe(2)
  })
  it('walks with the arrows or A and D, and uses what is near with Up, E, Enter or Space', () => {
    const { game } = testGame({ save: { screen: 'room', x: 628, done: {}, q: {}, met: {} } })
    onKeyDown(game, pressed('ArrowLeft').event)
    onKeyDown(game, pressed('d').event)
    expect(game.room.keys).toEqual({ l: 1, r: 1 })
    game.room.near = 200
    for (const key of ['ArrowUp', 'e', 'Enter', ' ']) onKeyDown(game, pressed(key).event)
    expect(game.room.specialUses).toBe(4)
    onKeyDown(game, pressed('Enter', document.getElementById('use')!).event)
    expect(game.room.specialUses).toBe(4)
  })
  it('goes back with Escape from a talk, and ignores keys typed into a field', () => {
    const { game } = testGame({ save: { screen: 'room', x: 300, done: {}, q: {}, met: {} } })
    game.save.screen = 'talk'
    const field = document.createElement('input')
    onKeyDown(game, pressed('Escape', field).event)
    expect(game.save.screen).toBe('talk')
    onKeyDown(game, pressed('Escape').event)
    expect(game.save.screen).toBe('room')
    game.save.screen = 'title'
    onKeyDown(game, pressed('Enter', document.getElementById('use')!).event)
    expect(game.save.screen).toBe('title')
  })
})
