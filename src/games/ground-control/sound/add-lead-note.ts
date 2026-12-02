import { hz } from '../../../arcade'
import type { AddEvent, Tune } from './tune'

export type LeadNote = {
  tune: Tune
  line: string
  i: number
  k: number
  pass: number
  st: number
  degree: [number, number]
}

// A lead note at step k, as Ground Control's compile: held for as many steps as the holds (-) after it, in the tune's
// lead wave and level (square, 0.017 by default); on the second pass of a tune with a harmony, a note a third below.
export const addLeadNote = (add: AddEvent, { tune, line, i, k, pass, st, degree }: LeadNote): void => {
  let length = 1
  while (i + length < tune.spb && line.charAt(i + length) === '-') length++
  const [step, octave] = degree
  add(k, [
    'n',
    hz(tune.root + (tune.sc[step] ?? 0) + 12 * octave),
    length * st * 0.95,
    tune.lt || 'square',
    tune.lv || 0.017,
  ])
  if (!pass || !tune.harm) return
  const below = step - 2 < 0 ? [step + 5, octave - 1] : [step - 2, octave]
  add(k, [
    'n',
    hz(tune.root + (tune.sc[below[0] ?? 0] ?? 0) + 12 * (below[1] ?? 0)),
    length * st * 0.95,
    'square',
    0.008,
  ])
}
