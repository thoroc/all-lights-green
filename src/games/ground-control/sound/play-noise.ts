import type { Game } from '../../../arcade'

// A burst of noise through a high-pass filter, as Ground Control's noise: only with the sound on and the audio made;
// the noise buffer, 0.3 s of random samples, made once; then faded out over d. Where the browser has no audio, silent.
export const playNoise = (game: Game, d: number, vol: number, hp: number): boolean => {
  const { context } = game.sound
  if (!game.save.snd || !context) return false
  try {
    if (!game.sound.noise) {
      const buffer = context.createBuffer(1, Math.floor(context.sampleRate * 0.3), context.sampleRate)
      const samples = buffer.getChannelData(0)
      for (let i = 0; i < samples.length; i++) samples[i] = game.host.random() * 2 - 1
      game.sound.noise = buffer
    }
    const source = context.createBufferSource()
    const gain = context.createGain()
    const filter = context.createBiquadFilter()
    const t = context.currentTime
    source.buffer = game.sound.noise
    filter.type = 'highpass'
    filter.frequency.value = hp
    gain.gain.setValueAtTime(vol, t)
    gain.gain.linearRampToValueAtTime(0, t + d)
    source.connect(filter)
    filter.connect(gain)
    gain.connect(context.destination)
    source.start()
    source.stop(t + d)
    return true
  } catch {
    return false
  }
}
