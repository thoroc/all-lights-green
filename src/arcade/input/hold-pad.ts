import { byId } from '../dom'
import type { Game } from '../game'

// A pad button that walks while held, as the originals' hold: held by a touch, a pointer, or Enter or Space; let go
// when the touch or pointer ends, is cancelled or leaves, the key comes up, or the button loses focus.
export const holdPad = (game: Game, id: string, way: 'l' | 'r'): void => {
  const button = byId(game.doc, id)
  const { keys } = game.room
  const press = (event: Event) => {
    event.preventDefault()
    keys[way] = 1
  }
  const release = () => {
    keys[way] = 0
  }
  button.addEventListener('touchstart', press, { passive: false })
  for (const type of ['touchend', 'touchcancel']) button.addEventListener(type, release)
  button.addEventListener('pointerdown', press)
  for (const type of ['pointerup', 'pointerleave', 'pointercancel']) button.addEventListener(type, release)
  button.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') press(event)
  })
  button.addEventListener('keyup', release)
  button.addEventListener('blur', release)
}
