import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { boo } from './boo'

describe('boo', () => {
  it("plays one low note, as the original's boo does", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['boo'] })
    original.inside('S.snd = true')
    original.exports.boo()
    const { game, audioLog } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    boo(game)
    expect(audioLog).toEqual(original.run.audioLog)
  })
})
