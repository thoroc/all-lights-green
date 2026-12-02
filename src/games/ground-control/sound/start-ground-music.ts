import type { Game } from '../../../arcade'
import { compileTune } from './compile-tune'
import { OFFICE_FUNK } from './office-funk'
import { playTuneEvent } from './play-tune-event'
import type { CompiledTune } from './tune'

// Ground Control's music set going, as its musicTick on load: every 125 ms, while the sound is on, the page shown and
// the audio running, the next step of the office funk (compiled on the first step heard, from step 0).
export const startGroundMusic = (game: Game): void => {
  let compiled: CompiledTune | null = null
  const tick = (): void => {
    const { context } = game.sound
    if (game.save.snd && !game.doc.hidden && context && context.state === 'running') {
      if (!compiled) {
        compiled = compileTune(OFFICE_FUNK)
        game.sound.step = 0
      }
      for (const event of compiled.ev[game.sound.step++ % compiled.n] ?? []) playTuneEvent(game, event)
    }
    game.host.setTimeout(tick, OFFICE_FUNK.step)
  }
  tick()
}
