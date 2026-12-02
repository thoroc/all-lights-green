import type { Game } from '../../../arcade'

// A kick drum, as Ground Control's kick: only with the sound on and the audio made; a sine dropping from 130 to 45 Hz
// and fading out. Where the browser has no audio, silent.
export const playKick = (game: Game): boolean => {
  const { context } = game.sound
  if (!game.save.snd || !context) return false
  try {
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    const t = context.currentTime
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(130, t)
    oscillator.frequency.exponentialRampToValueAtTime(45, t + 0.12)
    gain.gain.setValueAtTime(0.16, t)
    gain.gain.linearRampToValueAtTime(0, t + 0.14)
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start()
    oscillator.stop(t + 0.15)
    return true
  } catch {
    return false
  }
}
