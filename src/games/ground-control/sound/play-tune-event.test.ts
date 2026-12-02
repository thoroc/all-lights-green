import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { playTuneEvent } from './play-tune-event'

describe('playTuneEvent', () => {
  it('plays a note, a hi-hat, a snare or a kick', () => {
    const { game, audioLog } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    game.sound.context = game.host.audio()
    const played = (event: Parameters<typeof playTuneEvent>[1]) => {
      audioLog.length = 0
      playTuneEvent(game, event)
      return audioLog.join(' ')
    }
    expect(played(['n', 440, 0.1, 'triangle', 0.09])).toContain('.type=triangle')
    expect(played(['h', 0.03, 0.01])).toContain('.frequency.value=6000')
    expect(played(['s'])).toContain('.frequency.value=1500')
    expect(played(['k'])).toContain('.type=sine')
  })
})
