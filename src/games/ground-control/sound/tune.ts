// A sound in a compiled tune: a note (frequency, length in seconds, wave, level), a hi-hat (length, level), a snare,
// or a kick.
export type TuneEvent = ['n', number, number, string, number] | ['h', number, number] | ['s'] | ['k']
// Adds a sound at step k.
export type AddEvent = (k: number, event: TuneEvent) => void
// What a tune adds at each step besides its lead: bass, drums, chords. Given the step, its place in the bar, the
// bar's chord, the pass (0 or 1), the step's length in seconds, the tune and the bar.
export type TuneStyle = (
  add: AddEvent,
  k: number,
  i: number,
  chord: number[],
  pass: number,
  st: number,
  tune: Tune,
  bar?: number,
) => void
// A tune, as Ground Control's TUNES: its step in ms, steps per bar, root note, scale, bass octave offset, a chord and a
// lead line per bar, its style, and optionally the lead's wave, level and a harmony on the second pass.
export type Tune = {
  name: string
  step: number
  spb: number
  root: number
  sc: number[]
  bo: number
  prog: number[][]
  lead: string[]
  style: TuneStyle
  lt?: string
  lv?: number
  harm?: boolean
}
// A tune compiled to its sounds by step, and how many steps it runs before it loops.
export type CompiledTune = { ev: TuneEvent[][]; n: number }
