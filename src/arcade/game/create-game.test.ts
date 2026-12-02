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
      download: () => undefined,
      post: async () => true,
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
    game.save.cur = 1
    game.actions.play.retry()
    expect(game.round?.started).toBe(false)
    game.actions.play.begin()
    expect(game.round?.started).toBe(true)
    game.actions.play.choose(1 - (game.round?.cards[0]?.[1] ?? 0))
    expect(game.round?.coffee).toBe(2)
    game.actions.play.next()
    expect(game.round?.i).toBe(1)
    game.save.cur = 2
    game.actions.play.retry()
    game.actions.play.step(0)
    expect(game.round?.i).toBe(1)
    game.save.cur = 0
    game.actions.play.retry()
    game.actions.play.toggle(0)
    game.actions.play.check()
    expect(game.round?.miss).toBe(1)
    game.actions.play.quest(true)
    expect(game.save.q).toEqual({ prompt: 1 })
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
