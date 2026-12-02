import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { say } from './say'

describe('say', () => {
  it('shows a line under the scene, with who says it, and clears it after a time that grows with its length', () => {
    const { game, timers } = testGame()
    say(game, 'PIP', 'Hello.')
    expect(document.getElementById('sub')?.innerHTML).toBe('<b>PIP</b>Hello.')
    expect(timers.at(-1)?.ms).toBe(3800)
    say(game, '', 'x'.repeat(100))
    expect(document.getElementById('sub')?.innerHTML).toBe('x'.repeat(100))
    expect(timers.at(-1)?.ms).toBe(7000)
    expect(timers.at(-1)?.cleared).toEqual([1])
    timers.at(-1)?.run()
    expect(document.getElementById('sub')?.innerHTML).toBe('')
  })
})
