import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { recordingView } from '../../../fixtures/views'
import { basementConfig } from '../../games'
import { createGame } from './create-game'

describe('createGame', () => {
  it('loads the save for the game, with no round in play, the room as it starts, and actions for its buttons', () => {
    testGame()
    const storage = { read: () => '{"screen":"room","x":300,"done":{},"q":{},"met":{}}', write: () => undefined }
    const host = {
      setTimeout: () => 0,
      clearTimeout: () => undefined,
      setInterval: () => 0,
      requestFrame: () => 0,
      now: () => 0,
      dateNow: () => 0,
      audio: () => ({}) as AudioContext,
      random: () => 0,
    }
    const { view } = recordingView()
    const game = createGame({ doc: document, storage, host, config: basementConfig, view })
    expect(game.save.x).toBe(300)
    expect(game.round).toBeNull()
    game.actions.walkTo(101)
    expect([game.room.target, game.room.auto]).toEqual([215, 101])
    game.actions.start()
    expect(game.save.screen).toBe('intro')
    game.save.screen = 'talk'
    game.actions.back()
    expect(game.save.screen).toBe('room')
    game.save.screen = 'ask'
    game.save.cur = 0
    game.room.askDone = null
    game.actions.answer(game.config.asks[0]?.right ?? 0)
    expect(game.save.ask).toEqual({ 0: 1 })
    game.actions.backToWork()
    expect([game.save.screen, game.room.near]).toEqual(['room', -2])
    expect([game.config, game.doc, game.host, game.storage, game.room.view, game.room.ax]).toEqual([
      basementConfig,
      document,
      host,
      storage,
      view,
      40,
    ])
  })
})
