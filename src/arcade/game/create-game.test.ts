import { describe, expect, it } from 'bun:test'
import { createGame } from './create-game'

describe('createGame', () => {
  it('loads the save for the game, with no round in play', () => {
    const storage = { read: () => '{"screen":"room","x":300,"done":{},"q":{},"met":{}}', write: () => undefined }
    const config = {
      key: 'game-v1',
      jobs: 2,
      startX: 62,
      regExtra: [],
      resetScreens: [],
      stations: [],
      title: { heading: 'G', tagline: 't', readme: [] },
    }
    const game = createGame({ doc: document, storage, config })
    expect(game.save.x).toBe(300)
    expect(game.round).toBeNull()
    expect(game.config).toBe(config)
    expect(game.doc).toBe(document)
  })
})
