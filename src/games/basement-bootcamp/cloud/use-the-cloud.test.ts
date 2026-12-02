import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { loadOriginal } from '../../../../fixtures/oracle'
import { useTheCloud } from './use-the-cloud'

describe('useTheCloud', () => {
  it("answers each try at the plug as the original's cloud does: two warnings, a red flash and shake, then the same line", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['cloud'] })
    original.inside('S.snd = true')
    const { game, audioLog } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    for (let use = 0; use < 5; use++) {
      original.exports.cloud()
      useTheCloud(game)
      expect(document.getElementById('hint')?.textContent).toBe(
        original.inside("document.getElementById('hint').textContent"),
      )
      expect([game.room.flash, game.room.shake]).toEqual([original.inside('flash'), original.inside('shake')])
    }
    expect(audioLog).toEqual(original.run.audioLog)
    expect(game.room.specialUses).toBe(5)
  })
})
