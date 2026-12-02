import { hz } from '../../../arcade'
import type { TuneStyle } from './tune'

// The bass's note above the chord's root at each step of a bar, or none.
const bassline = [0, null, null, 0, null, null, 12, null, null, null, 10, null, 0, null, 7, null]

// The office funk's backing, as its style in Ground Control: a triangle bass on its steps, kicks on 1, 9 and 11, snares
// on 5 and 13, hi-hats on every other step (every step on the second pass), and chord stabs on 7 and 15 (and 4 on the
// second pass).
export const officeFunkStyle: TuneStyle = (add, k, i, chord, pass, st, tune) => {
  const bass = bassline[i]
  if (bass != null) add(k, ['n', hz(tune.root + tune.bo + (chord[0] ?? 0) + bass), st * 1.6, 'triangle', 0.09])
  if (i === 0 || i === 8 || i === 10) add(k, ['k'])
  if (i === 4 || i === 12) add(k, ['s'])
  if (i % 2 === 0 || pass) add(k, ['h', 0.03, i % 4 === 2 ? 0.018 : 0.01])
  if (i === 6 || i === 14 || (pass && i === 3))
    for (let j = 0; j < 3; j++) add(k, ['n', hz(tune.root + (chord[j] ?? 0)), st * 0.9, 'square', 0.006])
}
