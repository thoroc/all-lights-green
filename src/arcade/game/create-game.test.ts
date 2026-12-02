import { describe, expect, it } from 'bun:test'
import { recordingView } from '../../../fixtures/views'
import { basementConfig } from '../../games'
import { createGame } from './create-game'

describe('createGame', () => {
  it('loads the save for the game, with no round in play, and the room as it starts', () => {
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
