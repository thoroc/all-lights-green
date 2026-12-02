// A MIDI note's frequency, as the originals' hz: A4, note 69, at 440 Hz, doubling every 12 notes.
export const hz = (note: number): number => 440 * Math.pow(2, (note - 69) / 12)
