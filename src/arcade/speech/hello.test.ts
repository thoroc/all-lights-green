import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { hello } from './hello'

describe('hello', () => {
  it("has Pip say the game's hello once, and remembers it was said", () => {
    const { game, stored } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, hi: 0 } })
    hello(game)
    expect(document.getElementById('sub')?.textContent).toBe(`PIP${game.config.hello}`)
    expect(JSON.parse(stored()).hi).toBe(1)
    document.getElementById('sub')!.textContent = ''
    hello(game)
    expect(document.getElementById('sub')?.textContent).toBe('')
  })
})
