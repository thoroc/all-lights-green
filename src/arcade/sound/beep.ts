import type { Game } from '../game'

// One note, as the originals' beep: only with the sound on; the audio context made on first use; an oscillator of the
// given type (square by default) through a gain at vol (0.04 by default), held for 70% of d then ramped to silence.
// Where the browser has no audio the originals carry on silently; the result says whether the note was played.
export const beep = (game: Game, f: number, d: number, type?: string, vol?: number): boolean => {
  if (!game.save.snd) return false
  try {
    const context = game.sound.context ?? game.host.audio()
    game.sound.context = context
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = (type || 'square') as OscillatorType
    oscillator.frequency.value = f
    gain.gain.value = vol || 0.04
    gain.gain.setValueAtTime(vol || 0.04, context.currentTime + d * 0.7)
    gain.gain.linearRampToValueAtTime(0, context.currentTime + d)
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start()
    oscillator.stop(context.currentTime + d)
    return true
  } catch {
    return false
  }
}
