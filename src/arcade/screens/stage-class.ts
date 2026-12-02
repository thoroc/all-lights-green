import { talkCamera } from '../camera'
import type { Game } from '../game'

// The screens that cover the room, so the stage is drawn as a modal.
const covering = ['game', 'talk', 'ask', 'cert', 'admin', 'stairs', 'lift']

// The stage's class, as the originals' render sets it: modal when a screen covers the room; low while talking or
// interrupted, and to the left as well when the player stands right of the view's centre.
export const stageClass = ({ save, room }: Game): string => {
  const modal = covering.includes(save.screen) ? ' modal' : ''
  if (save.screen !== 'talk' && save.screen !== 'ask') return `stage${modal}`
  const left = save.x - talkCamera(save.x, room.view.vw) > room.view.vw / 2 ? ' lft' : ''
  return `stage${modal} low${left}`
}
