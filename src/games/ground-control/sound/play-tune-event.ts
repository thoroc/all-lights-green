import { beep } from '../../../arcade'
import type { Game } from '../../../arcade'
import { playKick } from './play-kick'
import { playNoise } from './play-noise'
import type { TuneEvent } from './tune'

// One sound of a compiled tune, as Ground Control's music loop plays it: a note, a hi-hat (noise above 6 kHz), a snare
// (noise above 1.5 kHz) or a kick.
export const playTuneEvent = (game: Game, event: TuneEvent): void => {
  if (event[0] === 'n') beep(game, event[1], event[2], event[3], event[4])
  else if (event[0] === 'h') playNoise(game, event[1], event[2], 6000)
  else if (event[0] === 's') playNoise(game, 0.12, 0.05, 1500)
  else playKick(game)
}
