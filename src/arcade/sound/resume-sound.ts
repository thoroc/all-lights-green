import type { Game } from '../game'

// A pointer press anywhere resumes sound the browser suspended, as the originals do, since browsers start audio only
// after a gesture.
export const resumeSound = ({ save, sound }: Game): void => {
  if (save.snd && sound.context && sound.context.state === 'suspended') void sound.context.resume()
}
