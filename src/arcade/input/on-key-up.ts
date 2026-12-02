import type { Game } from '../game'

// A key let go, as the originals' keyup: the left arrow or A, or the right arrow or D, stops walking that way.
export const onKeyUp = ({ room }: Game, { key }: KeyboardEvent): void => {
  if (key === 'ArrowLeft' || key === 'a') room.keys.l = 0
  if (key === 'ArrowRight' || key === 'd') room.keys.r = 0
}
