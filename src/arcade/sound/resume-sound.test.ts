import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { resumeSound } from './resume-sound'

describe('resumeSound', () => {
  it('resumes suspended sound on a press, only while the sound is on', () => {
    const { game } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: false } })
    resumeSound(game)
    game.sound.context = game.host.audio()
    resumeSound(game)
    expect(game.sound.context.state).toBe('suspended')
    game.save.snd = true
    resumeSound(game)
    expect(game.sound.context.state).toBe('running')
    resumeSound(game)
    expect(game.sound.context.state).toBe('running')
  })
})
