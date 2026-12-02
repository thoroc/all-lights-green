import type { Game } from '../game'

// A key pressed in a station, as the originals' keydown: in the sort game, the left arrow answers left and the right
// arrow right.
export const keyInGame = (game: Game, event: KeyboardEvent): void => {
  if (game.config.stations[game.save.cur]?.kind !== 'sort') return
  const side = ['ArrowLeft', 'ArrowRight'].indexOf(event.key)
  if (side < 0) return
  event.preventDefault()
  game.actions.play.choose(side)
}
