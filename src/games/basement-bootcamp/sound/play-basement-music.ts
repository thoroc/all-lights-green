import { beep, hz } from '../../../arcade'
import type { Game } from '../../../arcade'
import { BASEMENT_BASS, BASEMENT_LEAD } from './basement-tune'

// One step of the basement theme, as the original's music loop: only with the sound on, the page shown and the audio
// running; the lead's note if the step has one, and the bass on every other step, up an octave on the seventh of each
// bar.
export const playBasementMusic = (game: Game): void => {
  const { context } = game.sound
  if (!game.save.snd || game.doc.hidden || !context || context.state !== 'running') return
  const step = game.sound.step++ % 64
  const lead = BASEMENT_LEAD[step] ?? 0
  if (lead) beep(game, hz(lead), 0.13, 'square', 0.016)
  if (step % 2 === 0)
    beep(game, hz((BASEMENT_BASS[Math.floor(step / 8)] ?? 0) + (step % 8 === 6 ? 12 : 0)), 0.17, 'triangle', 0.06)
}
